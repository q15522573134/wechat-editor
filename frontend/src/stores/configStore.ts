import { create } from 'zustand'
import { UserConfig, LLMProvider } from '../types'

const defaultConfig: UserConfig = {
  llmProvider: 'openai',
  llmApiKey: '',
  imageApiKey: '',
  defaultTemplate: 'minimal',
  defaultStyle: {
    tone: 'casual',
    wordCount: 1500,
    extraInstructions: '',
  },
}

interface ConfigState extends UserConfig {
  setProvider: (provider: LLMProvider) => void
  setLlmApiKey: (key: string) => void
  setImageApiKey: (key: string) => void
  setDefaultTemplate: (template: string) => void
  setDefaultStyle: (style: UserConfig['defaultStyle']) => void
}

export const useConfigStore = create<ConfigState>((set) => ({
  ...defaultConfig,

  setProvider: (provider) => set({ llmProvider: provider }),
  setLlmApiKey: (key) => set({ llmApiKey: key }),
  setImageApiKey: (key) => set({ imageApiKey: key }),
  setDefaultTemplate: (template) => set({ defaultTemplate: template }),
  setDefaultStyle: (style) => set({ defaultStyle: style }),
}))
