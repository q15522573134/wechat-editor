import { useState } from 'react'
import { useMaterialStore } from '../stores/materialStore'
import { useArticleStore } from '../stores/articleStore'
import { useConfigStore } from '../stores/configStore'
import { useNavigate } from 'react-router-dom'
import { Check, Wand2 } from 'lucide-react'

export default function AIWrite() {
  const { materials, getCompletedMaterials } = useMaterialStore()
  const { setArticle, setGenerating, isGenerating } = useArticleStore()
  const { llmProvider, llmApiKey, defaultStyle } = useConfigStore()
  const navigate = useNavigate()

  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([])
  const [tone, setTone] = useState(defaultStyle.tone)
  const [wordCount, setWordCount] = useState(defaultStyle.wordCount)
  const [extraInstructions, setExtraInstructions] = useState(defaultStyle.extraInstructions)
  const [generatedContent, setGeneratedContent] = useState('')

  const completedMaterials = getCompletedMaterials()

  const toggleMaterial = (id: string) => {
    setSelectedMaterials((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    )
  }

  const generateArticle = async () => {
    if (selectedMaterials.length === 0) return
    if (!llmApiKey) {
      alert('请先在设置中配置 API Key')
      return
    }

    setGenerating(true)

    const selectedContents = selectedMaterials
      .map((id) => materials.find((m) => m.id === id)?.content)
      .filter(Boolean)
      .join('\n\n---\n\n')

    const prompt = `请根据以下素材，撰写一篇公众号文章。

写作要求：
- 风格：${tone === 'formal' ? '正式' : tone === 'casual' ? '轻松' : tone === 'professional' ? '专业' : '故事化'}
- 字数：约 ${wordCount} 字
${extraInstructions ? `- 额外要求：${extraInstructions}` : ''}

素材内容：
${selectedContents}

请输出 Markdown 格式的文章，包含标题和正文。`

    try {
      let apiUrl = ''
      let body: Record<string, unknown> = {}

      switch (llmProvider) {
        case 'openai':
          apiUrl = 'https://api.openai.com/v1/chat/completions'
          body = {
            model: 'gpt-4',
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.7,
          }
          break
        case 'zhipu':
          apiUrl = 'https://open.bigmodel.cn/api/paas/v4/chat/completions'
          body = {
            model: 'glm-4',
            messages: [{ role: 'user', content: prompt }],
          }
          break
        case 'qwen':
          apiUrl = 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation'
          body = {
            model: 'qwen-max',
            input: { messages: [{ role: 'user', content: prompt }] },
          }
          break
        case 'deepseek':
          apiUrl = 'https://api.deepseek.com/chat/completions'
          body = {
            model: 'deepseek-chat',
            messages: [{ role: 'user', content: prompt }],
          }
          break
      }

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${llmApiKey}`,
        },
        body: JSON.stringify(body),
      })

      const data = await response.json()
      let content = ''

      if (llmProvider === 'qwen') {
        content = data.output?.text || ''
      } else {
        content = data.choices?.[0]?.message?.content || ''
      }

      // 提取标题（第一个 # 开头的行）
      const titleMatch = content.match(/^#\s*(.+)$/m)
      const title = titleMatch ? titleMatch[1].trim() : '未命名文章'
      const articleContent = content.replace(/^#\s*.+\n?/, '').trim()

      setGeneratedContent(content)
      setArticle({
        id: Math.random().toString(36).substring(2, 9),
        title,
        content: articleContent,
        materials: selectedMaterials,
        style: { tone, wordCount, extraInstructions },
        createdAt: Date.now(),
        updatedAt: Date.now(),
      })
    } catch (error) {
      console.error('生成失败:', error)
      alert('文章生成失败，请检查 API Key 是否正确')
    } finally {
      setGenerating(false)
    }
  }

  const handleGoToEditor = () => {
    navigate('/editor')
  }

  return (
    <div className="max-w-4xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">AI 写作</h2>

      <div className="grid grid-cols-2 gap-8">
        {/* 左侧：素材选择和参数配置 */}
        <div className="space-y-6">
          {/* 素材选择 */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-medium text-gray-900 mb-3">选择素材</h3>
            <div className="space-y-2">
              {completedMaterials.map((material) => (
                <button
                  key={material.id}
                  onClick={() => toggleMaterial(material.id)}
                  className={`flex items-center gap-3 w-full p-3 rounded-lg border text-left transition-colors ${
                    selectedMaterials.includes(material.id)
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                    selectedMaterials.includes(material.id)
                      ? 'bg-blue-500 border-blue-500'
                      : 'border-gray-300'
                  }`}>
                    {selectedMaterials.includes(material.id) && (
                      <Check size={14} className="text-white" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 truncate">{material.title}</div>
                    <div className="text-sm text-gray-500 truncate">{material.content.substring(0, 60)}...</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 写作参数 */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-medium text-gray-900 mb-3">写作风格</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-600 mb-2 block">语气</label>
                <div className="flex gap-2">
                  {(['formal', 'casual', 'professional', 'story'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTone(t)}
                      className={`px-3 py-2 rounded text-sm border ${
                        tone === t
                          ? 'border-blue-500 bg-blue-50 text-blue-600'
                          : 'border-gray-200 text-gray-600'
                      }`}
                    >
                      {t === 'formal' ? '正式' : t === 'casual' ? '轻松' : t === 'professional' ? '专业' : '故事'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-2 block">目标字数: {wordCount}</label>
                <input
                  type="range"
                  min={500}
                  max={5000}
                  step={100}
                  value={wordCount}
                  onChange={(e) => setWordCount(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-2 block">额外要求</label>
                <textarea
                  value={extraInstructions}
                  onChange={(e) => setExtraInstructions(e.target.value)}
                  placeholder="例如：重点突出数据、加入案例分析..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
            </div>
          </div>

          <button
            onClick={generateArticle}
            disabled={isGenerating || selectedMaterials.length === 0}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            <Wand2 size={18} />
            {isGenerating ? '生成中...' : '生成文章'}
          </button>
        </div>

        {/* 右侧：生成结果预览 */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <h3 className="font-medium text-gray-900 mb-3">生成结果</h3>
          {generatedContent ? (
            <div className="space-y-4">
              <div className="prose prose-sm max-w-none">
                <pre className="whitespace-pre-wrap text-sm text-gray-700 bg-gray-50 p-4 rounded-lg overflow-auto max-h-96">
                  {generatedContent}
                </pre>
              </div>
              <button
                onClick={handleGoToEditor}
                className="w-full px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
              >
                去排版 →
              </button>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <p>选择素材并点击生成后，文章将显示在这里</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
