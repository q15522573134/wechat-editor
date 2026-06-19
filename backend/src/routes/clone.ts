import { Router } from 'express'
import axios from 'axios'
import * as cheerio from 'cheerio'
import { extractStyles } from '../services/styleExtractor'

const router = Router()

// 简单的请求频率限制
const requestCounts = new Map<string, { count: number; resetTime: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const record = requestCounts.get(ip)

  if (!record || now > record.resetTime) {
    requestCounts.set(ip, { count: 1, resetTime: now + 60000 })
    return true
  }

  if (record.count >= 5) {
    return false
  }

  record.count++
  return true
}

router.post('/analyze', async (req, res) => {
  const { url } = req.body
  const clientIp = req.ip || 'unknown'

  if (!url || !url.includes('mp.weixin.qq.com')) {
    return res.status(400).json({ error: '仅支持微信公众号文章链接' })
  }

  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({ error: '请求过于频繁，请稍后再试' })
  }

  try {
    const response = await axios.get(url, {
      timeout: 15000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
      },
      maxRedirects: 5,
    })

    const html = response.data
    const $ = cheerio.load(html)

    // 提取文章标题
    const title = $('h1').first().text().trim() ||
                  $('h2').first().text().trim() ||
                  $('title').text().trim() ||
                  '未命名文章'

    // 提取公众号名称
    const accountName = $('.profile_nickname').text().trim() ||
                        $('#js_name').text().trim() ||
                        ''

    // 提取正文 HTML 用于样式分析
    const contentHtml = $('#js_content').html() ||
                        $('.rich_media_content').html() ||
                        ''

    // 提取样式
    const extractedStyle = extractStyles(contentHtml)

    res.json({
      success: true,
      title,
      accountName,
      style: extractedStyle,
    })
  } catch (error) {
    console.error('模板克隆失败:', error)
    res.status(500).json({
      error: '无法访问该文章，可能受微信反爬限制',
      fallback: '请手动复制文章 HTML 内容粘贴',
    })
  }
})

// 手动粘贴 HTML 分析
router.post('/analyze-html', (req, res) => {
  const { html } = req.body

  if (!html) {
    return res.status(400).json({ error: '请提供 HTML 内容' })
  }

  try {
    const extractedStyle = extractStyles(html)
    res.json({
      success: true,
      style: extractedStyle,
    })
  } catch (error) {
    res.status(500).json({ error: '解析失败' })
  }
})

export default router
