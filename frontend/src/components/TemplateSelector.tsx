import { useLayoutStore } from '../stores/layoutStore'
import { Check } from 'lucide-react'

export default function TemplateSelector() {
  const { templates, config, applyTemplate } = useLayoutStore()

  return (
    <div className="space-y-4">
      <h3 className="font-medium text-gray-900">选择模板</h3>
      <div className="grid grid-cols-2 gap-3">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => applyTemplate(template.id)}
            className={`relative p-4 rounded-lg border-2 text-left transition-all ${
              config.templateId === template.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            {config.templateId === template.id && (
              <div className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <Check size={12} className="text-white" />
              </div>
            )}
            <div className="font-medium text-gray-900">{template.name}</div>
            <div className="text-sm text-gray-500 mt-1">{template.description}</div>
            {!template.isBuiltin && (
              <span className="text-xs text-blue-600 mt-2 inline-block">自定义</span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
