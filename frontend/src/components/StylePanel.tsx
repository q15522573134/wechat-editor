import { useLayoutStore } from '../stores/layoutStore'

export default function StylePanel() {
  const { config, setConfig } = useLayoutStore()

  return (
    <div className="space-y-6">
      <h3 className="font-medium text-gray-900">参数微调</h3>

      {/* 颜色 */}
      <div className="space-y-3">
        <label className="text-sm text-gray-600">主色调</label>
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={config.primaryColor}
            onChange={(e) => setConfig({ primaryColor: e.target.value })}
            className="w-10 h-10 rounded border border-gray-200 cursor-pointer"
          />
          <span className="text-sm text-gray-500">{config.primaryColor}</span>
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm text-gray-600">背景色</label>
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={config.backgroundColor}
            onChange={(e) => setConfig({ backgroundColor: e.target.value })}
            className="w-10 h-10 rounded border border-gray-200 cursor-pointer"
          />
          <span className="text-sm text-gray-500">{config.backgroundColor}</span>
        </div>
      </div>

      {/* 字号 */}
      <div className="space-y-3">
        <label className="text-sm text-gray-600">正文字号: {config.fontSize}px</label>
        <input
          type="range"
          min={12}
          max={20}
          value={config.fontSize}
          onChange={(e) => setConfig({ fontSize: Number(e.target.value) })}
          className="w-full"
        />
      </div>

      {/* 行距 */}
      <div className="space-y-3">
        <label className="text-sm text-gray-600">行距: {config.lineHeight}</label>
        <input
          type="range"
          min={1.2}
          max={2.5}
          step={0.05}
          value={config.lineHeight}
          onChange={(e) => setConfig({ lineHeight: Number(e.target.value) })}
          className="w-full"
        />
      </div>

      {/* 段间距 */}
      <div className="space-y-3">
        <label className="text-sm text-gray-600">段间距: {config.paragraphSpacing}px</label>
        <input
          type="range"
          min={8}
          max={48}
          value={config.paragraphSpacing}
          onChange={(e) => setConfig({ paragraphSpacing: Number(e.target.value) })}
          className="w-full"
        />
      </div>

      {/* 图片圆角 */}
      <div className="space-y-3">
        <label className="text-sm text-gray-600">图片圆角: {config.imageBorderRadius}px</label>
        <input
          type="range"
          min={0}
          max={24}
          value={config.imageBorderRadius}
          onChange={(e) => setConfig({ imageBorderRadius: Number(e.target.value) })}
          className="w-full"
        />
      </div>

      {/* 引用样式 */}
      <div className="space-y-3">
        <label className="text-sm text-gray-600">引用样式</label>
        <div className="flex gap-2">
          {(['border', 'background', 'italic'] as const).map((style) => (
            <button
              key={style}
              onClick={() => setConfig({ quoteStyle: style })}
              className={`px-3 py-2 rounded text-sm border ${
                config.quoteStyle === style
                  ? 'border-blue-500 bg-blue-50 text-blue-600'
                  : 'border-gray-200 text-gray-600'
              }`}
            >
              {style === 'border' ? '边框' : style === 'background' ? '背景' : '斜体'}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
