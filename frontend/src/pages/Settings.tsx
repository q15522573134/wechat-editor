import { useConfigStore } from '../stores/configStore'

export default function Settings() {
  const {
    llmProvider,
    llmApiKey,
    imageApiKey,
    defaultStyle,
    setProvider,
    setLlmApiKey,
    setImageApiKey,
    setDefaultStyle,
  } = useConfigStore()

  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">系统设置</h2>

      <div className="space-y-6">
        {/* API 配置 */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">API 配置</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-2">大模型提供商</label>
              <select
                value={llmProvider}
                onChange={(e) => setProvider(e.target.value as any)}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="openai">OpenAI</option>
                <option value="zhipu">智谱 AI</option>
                <option value="qwen">通义千问</option>
                <option value="deepseek">DeepSeek</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">大模型 API Key</label>
              <input
                type="password"
                value={llmApiKey}
                onChange={(e) => setLlmApiKey(e.target.value)}
                placeholder="sk-..."
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-400 mt-1">API Key 仅存储在本地浏览器中</p>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">图像生成 API Key（用于长图背景）</label>
              <input
                type="password"
                value={imageApiKey}
                onChange={(e) => setImageApiKey(e.target.value)}
                placeholder="sk-..."
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* 默认设置 */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">默认设置</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-2">默认写作风格</label>
              <select
                value={defaultStyle.tone}
                onChange={(e) =>
                  setDefaultStyle({ ...defaultStyle, tone: e.target.value as any })
                }
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="formal">正式</option>
                <option value="casual">轻松</option>
                <option value="professional">专业</option>
                <option value="story">故事化</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">默认字数: {defaultStyle.wordCount}</label>
              <input
                type="range"
                min={500}
                max={5000}
                step={100}
                value={defaultStyle.wordCount}
                onChange={(e) =>
                  setDefaultStyle({ ...defaultStyle, wordCount: Number(e.target.value) })
                }
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
