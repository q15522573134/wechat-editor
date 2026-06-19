import { useState, useRef } from 'react'
import { useMaterialStore } from '../stores/materialStore'
import { useNavigate } from 'react-router-dom'
import MaterialCard from '../components/MaterialCard'
import { uploadFile, fetchLink } from '../utils/api'
import { Plus, Link, FileText, Mic, Image } from 'lucide-react'

export default function Workbench() {
  const { materials, addMaterial, removeMaterial, updateMaterial } = useMaterialStore()
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [showAddMenu, setShowAddMenu] = useState(false)
  const [linkUrl, setLinkUrl] = useState('')
  const [textContent, setTextContent] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const generateId = () => Math.random().toString(36).substring(2, 9)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'audio' | 'image') => {
    const file = e.target.files?.[0]
    if (!file) return

    const id = generateId()
    addMaterial({
      id,
      type,
      title: file.name,
      content: '',
      rawData: '',
      status: 'processing',
      createdAt: Date.now(),
    })

    try {
      const result = await uploadFile(file, type)
      updateMaterial(id, {
        rawData: result.url,
        status: 'completed',
        content: type === 'image' ? '图片已上传' : '音频已上传（转文字功能开发中）',
      })
    } catch (error) {
      updateMaterial(id, { status: 'error' })
    }
  }

  const handleLinkSubmit = async () => {
    if (!linkUrl.trim()) return

    const id = generateId()
    addMaterial({
      id,
      type: 'link',
      title: linkUrl,
      content: '',
      rawData: linkUrl,
      status: 'processing',
      createdAt: Date.now(),
    })
    setIsProcessing(true)

    try {
      const result = await fetchLink(linkUrl)
      updateMaterial(id, {
        title: result.title || linkUrl,
        content: result.content,
        status: 'completed',
      })
      setLinkUrl('')
    } catch (error) {
      updateMaterial(id, { status: 'error' })
    } finally {
      setIsProcessing(false)
    }
  }

  const handleTextSubmit = () => {
    if (!textContent.trim()) return

    addMaterial({
      id: generateId(),
      type: 'text',
      title: textContent.substring(0, 30) + '...',
      content: textContent,
      rawData: textContent,
      status: 'completed',
      createdAt: Date.now(),
    })
    setTextContent('')
  }

  const completedMaterials = materials.filter((m) => m.status === 'completed')

  return (
    <div className="max-w-4xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">工作台</h2>

      {/* 素材列表 */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">我的素材</h3>
          <div className="relative">
            <button
              onClick={() => setShowAddMenu(!showAddMenu)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus size={18} />
              添加素材
            </button>

            {showAddMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                <button
                  onClick={() => { fileInputRef.current?.click(); setShowAddMenu(false) }}
                  className="flex items-center gap-3 w-full px-4 py-3 text-left hover:bg-gray-50"
                >
                  <Mic size={16} className="text-gray-500" />
                  <span>上传音频</span>
                </button>
                <button
                  onClick={() => { fileInputRef.current?.click(); setShowAddMenu(false) }}
                  className="flex items-center gap-3 w-full px-4 py-3 text-left hover:bg-gray-50"
                >
                  <Image size={16} className="text-gray-500" />
                  <span>上传图片</span>
                </button>
                <button
                  onClick={() => setShowAddMenu(false)}
                  className="flex items-center gap-3 w-full px-4 py-3 text-left hover:bg-gray-50"
                >
                  <Link size={16} className="text-gray-500" />
                  <span>添加链接</span>
                </button>
                <button
                  onClick={() => setShowAddMenu(false)}
                  className="flex items-center gap-3 w-full px-4 py-3 text-left hover:bg-gray-50"
                >
                  <FileText size={16} className="text-gray-500" />
                  <span>输入文本</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 添加链接表单 */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="输入文章链接..."
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleLinkSubmit}
              disabled={isProcessing}
              className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:opacity-50"
            >
              {isProcessing ? '抓取中...' : '抓取'}
            </button>
          </div>
        </div>

        {/* 添加文本表单 */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
          <textarea
            placeholder="输入或粘贴文本内容..."
            value={textContent}
            onChange={(e) => setTextContent(e.target.value)}
            rows={4}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
          <div className="flex justify-end mt-2">
            <button
              onClick={handleTextSubmit}
              className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
            >
              添加文本
            </button>
          </div>
        </div>

        {/* 素材卡片列表 */}
        <div className="space-y-3">
          {materials.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <p>还没有素材，点击上方添加</p>
            </div>
          ) : (
            materials.map((material) => (
              <MaterialCard
                key={material.id}
                material={material}
                onRemove={removeMaterial}
                onEdit={(id) => console.log('edit', id)}
              />
            ))
          )}
        </div>
      </div>

      {/* 开始写作按钮 */}
      {completedMaterials.length > 0 && (
        <div className="flex justify-end">
          <button
            onClick={() => navigate('/write')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            开始写作 →
          </button>
        </div>
      )}

      {/* 隐藏的文件输入 */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={(e) => handleFileUpload(e, 'audio')}
        accept=".mp3,.wav,.m4a"
      />
    </div>
  )
}
