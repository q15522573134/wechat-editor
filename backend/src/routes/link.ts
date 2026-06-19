import { Router } from 'express'
import axios from 'axios'
import * as cheerio from 'cheerio'

const router = Router()

router.post('/fetch', async (req, res) => {
  const { url } = req.body

  if (!url || !url.startsWith('http')) {
    return res.status(400).json({ error: '无效的链接' })
  }

  try {
    const response = await axios.get(url, {
      timeout: 15000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
    })

    const $ = cheerio.load(response.data)

    // 尝试提取标题
    const title = $('h1').first().text().trim() ||
                  $('h2').first().text().trim() ||
                  $('title').text().trim() ||
                  '未命名文章'

    // 尝试提取正文
    let content = ''
    const contentSelectors = [
      'article',
      '.post-content',
      '.entry-content',
      '.article-content',
      '#js_content', // 公众号文章正文
      '.rich_media_content', // 公众号
      'main',
      '.content',
    ]

    for (const selector of contentSelectors) {
      const el = $(selector).first()
      if (el.length && el.text().trim().length > 100) {
        content = el.text().trim()
        break
      }
    }

    // 如果没找到，尝试提取最长的一段文本
    if (!content) {
      let maxLength = 0
      $('p').each((_, el) => {
        const text = $(el).text().trim()
        if (text.length > maxLength) {
          maxLength = text.length
          content = text
        }
      })
    }

    // 提取图片
    const images: string[] = []
    $('img').each((_, el) => {
      const src = $(el).attr('src') || $(el).attr('data-src')
      if (src && src.startsWith('http')) {
        images.push(src)
      }
    })

    res.json({
      success: true,
      title,
      content: content.substring(0, 5000),
      images: images.slice(0, 10),
      url,
    })
  } catch (error) {
    console.error('链接抓取失败:', error)
    res.status(500).json({
      error: '链接抓取失败，请检查链接是否可访问',
      details: error instanceof Error ? error.message : '未知错误',
    })
  }
})

export default router
