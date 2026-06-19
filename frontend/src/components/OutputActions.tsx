import { useArticleStore } from '../stores/articleStore'
import { useLayoutStore } from '../stores/layoutStore'
import { generateStyledHTML } from '../utils/htmlGenerator'
import { Copy, Download, Image } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function OutputActions() {
  const { currentArticle } = useArticleStore()
  const { config } = useLayoutStore()
  const navigate = useNavigate()

  if (!currentArticle) return null

  const handleCopy = async () => {
    const html = generateStyledHTML(currentArticle.content, config)
    const blob = new Blob([html], { type: 'text/html' })
    const data = new ClipboardItem({ 'text/html': blob })
    await navigator.clipboard.write([data])
    alert('已复制到剪贴板')
  }

  const handleExport = () => {
    const html = generateStyledHTML(currentArticle.content, config)
    const fullHTML = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${currentArticle.title}</title>
</head>
<body>
${html}
</body>
</html>`
    const blob = new Blob([fullHTML], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${currentArticle.title}.html`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handleCopy}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        <Copy size={16} />
        复制富文本
      </button>
      <button
        onClick={handleExport}
        className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
      >
        <Download size={16} />
        导出 HTML
      </button>
      <button
        onClick={() => navigate('/image')}
        className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
      >
        <Image size={16} />
        生成长图
      </button>
    </div>
  )
}
