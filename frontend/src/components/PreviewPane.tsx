import { useArticleStore } from '../stores/articleStore'
import { useLayoutStore } from '../stores/layoutStore'
import { generateStyledHTML } from '../utils/htmlGenerator'

export default function PreviewPane() {
  const { currentArticle } = useArticleStore()
  const { config } = useLayoutStore()

  if (!currentArticle) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        <p>暂无文章，请先前往 AI 写作生成文章</p>
      </div>
    )
  }

  const html = generateStyledHTML(currentArticle.content, config)

  return (
    <div className="bg-gray-100 rounded-lg p-4 h-full overflow-auto">
      <div className="bg-white rounded-lg shadow-sm">
        <div
          dangerouslySetInnerHTML={{ __html: html }}
          className="wechat-preview"
        />
      </div>
    </div>
  )
}
