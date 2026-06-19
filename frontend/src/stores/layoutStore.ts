import { create } from 'zustand'
import { LayoutConfig, Template } from '../types'

const defaultConfig: LayoutConfig = {
  templateId: 'minimal',
  primaryColor: '#333333',
  backgroundColor: '#ffffff',
  textColor: '#333333',
  fontSize: 16,
  headingSizes: { h1: 24, h2: 20, h3: 18 },
  lineHeight: 1.75,
  paragraphSpacing: 24,
  imageBorderRadius: 8,
  imageShadow: false,
  quoteStyle: 'border',
  dividerStyle: 'solid',
  listStyle: 'disc',
  layoutType: 'single',
  padding: 20,
}

const builtinTemplates: Template[] = [
  {
    id: 'minimal',
    name: '简约商务',
    description: '黑白灰主调，简洁大气',
    preview: '',
    isBuiltin: true,
    config: { ...defaultConfig, templateId: 'minimal' },
  },
  {
    id: 'literary',
    name: '文艺清新',
    description: '淡绿/米色，手写字体感',
    preview: '',
    isBuiltin: true,
    config: {
      ...defaultConfig,
      templateId: 'literary',
      primaryColor: '#2d5016',
      backgroundColor: '#faf8f5',
      textColor: '#4a4a4a',
      fontSize: 15,
      lineHeight: 2,
      quoteStyle: 'background',
    },
  },
  {
    id: 'tech',
    name: '科技感',
    description: '深蓝/紫色，等宽字体',
    preview: '',
    isBuiltin: true,
    config: {
      ...defaultConfig,
      templateId: 'tech',
      primaryColor: '#2563eb',
      backgroundColor: '#0f172a',
      textColor: '#e2e8f0',
      fontSize: 15,
      headingSizes: { h1: 26, h2: 22, h3: 18 },
      lineHeight: 1.8,
      imageBorderRadius: 12,
      imageShadow: true,
    },
  },
]

interface LayoutState {
  config: LayoutConfig
  templates: Template[]
  setConfig: (config: Partial<LayoutConfig>) => void
  applyTemplate: (templateId: string) => void
  addTemplate: (template: Template) => void
}

export const useLayoutStore = create<LayoutState>((set, get) => ({
  config: { ...defaultConfig },
  templates: [...builtinTemplates],

  setConfig: (updates) =>
    set((state) => ({
      config: { ...state.config, ...updates },
    })),

  applyTemplate: (templateId) => {
    const template = get().templates.find((t) => t.id === templateId)
    if (template) {
      set({ config: { ...template.config } })
    }
  },

  addTemplate: (template) =>
    set((state) => ({
      templates: [...state.templates, template],
    })),
}))
