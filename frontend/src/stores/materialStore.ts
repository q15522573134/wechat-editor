import { create } from 'zustand'
import { Material } from '../types'

interface MaterialState {
  materials: Material[]
  addMaterial: (material: Material) => void
  updateMaterial: (id: string, updates: Partial<Material>) => void
  removeMaterial: (id: string) => void
  getMaterialById: (id: string) => Material | undefined
  getCompletedMaterials: () => Material[]
}

export const useMaterialStore = create<MaterialState>((set, get) => ({
  materials: [],

  addMaterial: (material) =>
    set((state) => ({
      materials: [...state.materials, material],
    })),

  updateMaterial: (id, updates) =>
    set((state) => ({
      materials: state.materials.map((m) =>
        m.id === id ? { ...m, ...updates } : m
      ),
    })),

  removeMaterial: (id) =>
    set((state) => ({
      materials: state.materials.filter((m) => m.id !== id),
    })),

  getMaterialById: (id) => get().materials.find((m) => m.id === id),

  getCompletedMaterials: () =>
    get().materials.filter((m) => m.status === 'completed'),
}))
