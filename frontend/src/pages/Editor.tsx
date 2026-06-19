import TemplateSelector from '../components/TemplateSelector'
import StylePanel from '../components/StylePanel'
import PreviewPane from '../components/PreviewPane'
import OutputActions from '../components/OutputActions'

export default function Editor() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">排版编辑</h2>
        <OutputActions />
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* 左侧控制面板 */}
        <div className="w-80 flex-shrink-0 space-y-6 overflow-auto">
          <TemplateSelector />
          <div className="border-t border-gray-200 pt-6">
            <StylePanel />
          </div>
        </div>

        {/* 右侧预览区 */}
        <div className="flex-1 min-h-0">
          <PreviewPane />
        </div>
      </div>
    </div>
  )
}
