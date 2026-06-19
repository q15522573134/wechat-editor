import { useState, useRef } from 'react'
import { useArticleStore } from '../stores/articleStore'
import { useConfigStore } from '../stores/configStore'
import { useLayoutStore } from '../stores/layoutStore'
import { generateStyledHTML } from '../utils/htmlGenerator'
import { toPng } from 'html-to-image'
import { Wand2, Download, Loader2 } from 'lucide-react'

export default function LongImage() {
  const { currentArticle } = useArticleStore()
  const { imageApiKey } = useConfigStore()
  const { config } = useLayoutStore()
  const previewRef = useRef<HTMLDivElement>(null)

  const [imagePrompt, setImagePrompt] = useState('')
  const [backgroundImage, setBackgroundImage] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [isExporting, setIsExporting] = useState(false)

  if (!currentArticle) {
    return (
      <div className="max-w-4xl">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">长图生成</h2>
        <div className="text-center py-12 text-gray-400">
          <p>暂无文章，请先前往 AI 写作生成文章</p>
        </div>
      </div>
    )
  }

  const generateBackground = async () => {
    if (!imageApiKey) {
      alert('请先在设置中配置图像生成 API Key')
      return
    }

    setIsGenerating(true)
    const prompt = imagePrompt || currentArticle.title

    try {
      // 使用 DALL-E 生成背景
      const response = await fetch('https://api.openai.com/v1/images/generations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${imageApiKey}`,
        },
        body: JSON.stringify({
          model: 'dall-e-3',
          prompt: `Create a beautiful, subtle background image for a WeChat article about: ${prompt}. The image should be elegant, minimal, and suitable as a text background. Soft colors, artistic style.`,
          size: '1024x1792', // 竖版图片
          n: 1,
        }),
      })

      const data = await response.json()
      if (data.data?.[0]?.url) {
        setBackgroundImage(data.data[0].url)
      } else {
        alert('图片生成失败')
      }
    } catch (error) {
      console.error('生成失败:', error)
      alert('图片生成失败，请检查 API Key')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownload = async () => {
    if (!previewRef.current) return

    setIsExporting(true)
    try {
      const dataUrl = await toPng(previewRef.current, {
        quality: 1,
        pixelRatio: 2,
      })

      const a = document.createElement('a')
      a.href = dataUrl
      a.download = `${currentArticle.title}_长图.png`
      a.click()
    } catch (error) {
      console.error('导出失败:', error)
      alert('导出失败')
    } finally {
      setIsExporting(false)
    }
  }

  const html = generateStyledHTML(currentArticle.content, config)

  return (
    <div className="max-w-4xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">长图生成</h2>

      <div className="grid grid-cols-2 gap-8">
        {/* 左侧：配置 */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-medium text-gray-900 mb-3">背景图片</h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="输入图片主题描述（可选，默认使用文章标题）"
                value={imagePrompt}
                onChange={(e) => setImagePrompt(e.target.value)}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={generateBackground}
                disabled={isGenerating}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {isGenerating ? <Loader2 size={18} className="animate-spin" /> : <Wand2 size={18} />}
                {isGenerating ? '生成中...' : '生成背景图'}
              </button>
            </div>
          </div>

          {backgroundImage && (
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h3 className="font-medium text-gray-900 mb-3">背景预览</h3>
              <img
                src={backgroundImage}
                alt="背景"
                className="w-full rounded-lg"
              />
            </div>
          )}

          <button
            onClick={handleDownload}
            disabled={isExporting}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:opacity-50"
          >
            <Download size={18} />
            {isExporting ? '导出中...' : '下载长图'}
          </button>
        </div>

        {/* 右侧：长图预览 */}
        <div className="bg-gray-100 rounded-lg p-4 overflow-auto max-h-[800px]">
          <h3 className="font-medium text-gray-900 mb-3">长图预览</h3>
          <div
            ref={previewRef}
            className="relative"
            style={{ width: '375px', margin: '0 auto' }}
          >
            {backgroundImage && (
              <img
                src={backgroundImage}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
                style={{ zIndex: 0 }}
              />
            )}
            <div
              className="relative"
              style={{
                zIndex: 1,
                backgroundColor: backgroundImage ? 'rgba(255,255,255,0.85)' : config.backgroundColor,
                backdropFilter: backgroundImage ? 'blur(4px)' : 'none',
              }}
            >
              <div dangerouslySetInnerHTML={{ __html: html }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
