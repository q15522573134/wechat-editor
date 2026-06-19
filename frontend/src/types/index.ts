export type MaterialType = 'audio' | 'link' | 'image' | 'text'

export interface Material {
  id: string
  type: MaterialType
  title: string
  content: string
  rawData: string
  status: 'pending' | 'processing' | 'completed' | 'error'
  createdAt: number
}

export interface Article {
  id: string
  title: string
  content: string
  materials: string[]
  style: WritingStyle
  createdAt: number
  updatedAt: number
}

export interface WritingStyle {
  tone: 'formal' | 'casual' | 'professional' | 'story'
  wordCount: number
  extraInstructions: string
}

export interface LayoutConfig {
  templateId: string
  primaryColor: string
  backgroundColor: string
  textColor: string
  fontSize: number
  headingSizes: { h1: number; h2: number; h3: number }
  lineHeight: number
  paragraphSpacing: number
  imageBorderRadius: number
  imageShadow: boolean
  quoteStyle: 'border' | 'background' | 'italic'
  dividerStyle: 'solid' | 'dashed' | 'dotted'
  listStyle: 'disc' | 'circle' | 'square'
  layoutType: 'single' | 'card'
  padding: number
}

export interface Template {
  id: string
  name: string
  description: string
  preview: string
  config: LayoutConfig
  isBuiltin: boolean
}

export type LLMProvider = 'openai' | 'zhipu' | 'qwen' | 'deepseek'

export interface UserConfig {
  llmProvider: LLMProvider
  llmApiKey: string
  imageApiKey: string
  defaultTemplate: string
  defaultStyle: WritingStyle
}

export interface CloneResult {
  success: boolean
  template?: Partial<LayoutConfig>
  error?: string
}
