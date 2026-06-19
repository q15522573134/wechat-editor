import { Material } from '../types'
import { FileAudio, Link, Image, FileText, X, Edit3 } from 'lucide-react'

interface MaterialCardProps {
  material: Material
  onRemove: (id: string) => void
  onEdit: (id: string) => void
}

const typeIcons = {
  audio: FileAudio,
  link: Link,
  image: Image,
  text: FileText,
}

const typeLabels = {
  audio: '音频',
  link: '链接',
  image: '图片',
  text: '文本',
}

const statusLabels = {
  pending: '待处理',
  processing: '处理中',
  completed: '已完成',
  error: '出错',
}

const statusColors = {
  pending: 'bg-gray-100 text-gray-600',
  processing: 'bg-yellow-100 text-yellow-700',
  completed: 'bg-green-100 text-green-700',
  error: 'bg-red-100 text-red-700',
}

export default function MaterialCard({ material, onRemove, onEdit }: MaterialCardProps) {
  const Icon = typeIcons[material.type]

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 rounded-lg">
            <Icon size={20} className="text-blue-600" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-500">{typeLabels[material.type]}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[material.status]}`}>
                {statusLabels[material.status]}
              </span>
            </div>
            <h3 className="font-medium text-gray-900 mt-1 truncate max-w-xs">{material.title}</h3>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(material.id)}
            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
          >
            <Edit3 size={16} />
          </button>
          <button
            onClick={() => onRemove(material.id)}
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      </div>
      {material.content && (
        <p className="mt-3 text-sm text-gray-600 line-clamp-2">{material.content}</p>
      )}
    </div>
  )
}
