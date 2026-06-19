import express from 'express'
import cors from 'cors'
import path from 'path'
import materialRoutes from './routes/material'
import linkRoutes from './routes/link'
import cloneRoutes from './routes/clone'
import uploadRoutes from './routes/upload'

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// 静态文件服务
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

// API 路由
app.use('/api/material', materialRoutes)
app.use('/api/link', linkRoutes)
app.use('/api/clone', cloneRoutes)
app.use('/api/upload', uploadRoutes)

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

export default app
