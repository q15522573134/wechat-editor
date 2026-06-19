import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
})

export default api

export const uploadFile = async (file: File, type: string) => {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('type', type)
  const response = await api.post('/upload/file', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}

export const fetchLink = async (url: string) => {
  const response = await api.post('/link/fetch', { url })
  return response.data
}

export const cloneTemplate = async (url: string) => {
  const response = await api.post('/clone/analyze', { url })
  return response.data
}
