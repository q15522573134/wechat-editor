import { create } from 'zustand'
import { Article } from '../types'

interface ArticleState {
  currentArticle: Article | null
  isGenerating: boolean
  setArticle: (article: Article | null) => void
  updateArticle: (updates: Partial<Article>) => void
  setGenerating: (value: boolean) => void
}

export const useArticleStore = create<ArticleState>((set) => ({
  currentArticle: null,
  isGenerating: false,

  setArticle: (article) => set({ currentArticle: article }),

  updateArticle: (updates) =>
    set((state) => ({
      currentArticle: state.currentArticle
        ? { ...state.currentArticle, ...updates, updatedAt: Date.now() }
        : null,
    })),

  setGenerating: (value) => set({ isGenerating: value }),
}))
