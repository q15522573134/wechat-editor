import * as cheerio from 'cheerio'

export interface ExtractedStyle {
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

export function extractStyles(html: string): Partial<ExtractedStyle> {
  const $ = cheerio.load(html)
  const style: Partial<ExtractedStyle> = {}

  // 提取正文颜色
  const paragraphs = $('p')
  if (paragraphs.length) {
    const firstP = paragraphs.first()
    const color = firstP.css('color')
    if (color) style.textColor = rgbToHex(color)
  }

  // 提取背景色
  const body = $('body')
  const bgColor = body.css('background-color')
  if (bgColor && bgColor !== 'rgba(0, 0, 0, 0)') {
    style.backgroundColor = rgbToHex(bgColor)
  }

  // 提取标题颜色作为主色调
  const h1 = $('h1').first()
  const h1Color = h1.css('color')
  if (h1Color) style.primaryColor = rgbToHex(h1Color)

  // 提取标题字号
  const h1Size = h1.css('font-size')
  const h2Size = $('h2').first().css('font-size')
  const h3Size = $('h3').first().css('font-size')
  if (h1Size || h2Size || h3Size) {
    style.headingSizes = {
      h1: parseFontSize(h1Size) || 24,
      h2: parseFontSize(h2Size) || 20,
      h3: parseFontSize(h3Size) || 18,
    }
  }

  // 提取正文字号
  const pSize = paragraphs.first().css('font-size')
  if (pSize) style.fontSize = parseFontSize(pSize)

  // 提取行距
  const lineHeight = paragraphs.first().css('line-height')
  if (lineHeight) {
    const parsed = parseFloat(lineHeight)
    if (!isNaN(parsed)) style.lineHeight = parsed
  }

  // 提取引用样式
  const blockquote = $('blockquote').first()
  if (blockquote.length) {
    const borderLeft = blockquote.css('border-left')
    const bgColor = blockquote.css('background-color')
    if (borderLeft && borderLeft !== 'none') {
      style.quoteStyle = 'border'
    } else if (bgColor && bgColor !== 'rgba(0, 0, 0, 0)') {
      style.quoteStyle = 'background'
    } else {
      style.quoteStyle = 'italic'
    }
  }

  // 提取图片样式
  const img = $('img').first()
  if (img.length) {
    const borderRadius = img.css('border-radius')
    if (borderRadius) style.imageBorderRadius = parseInt(borderRadius)
    const boxShadow = img.css('box-shadow')
    style.imageShadow = !!boxShadow && boxShadow !== 'none'
  }

  return style
}

function rgbToHex(rgb: string): string {
  if (rgb.startsWith('#')) return rgb

  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/)
  if (!match) return '#333333'

  const r = parseInt(match[1]).toString(16).padStart(2, '0')
  const g = parseInt(match[2]).toString(16).padStart(2, '0')
  const b = parseInt(match[3]).toString(16).padStart(2, '0')

  return `#${r}${g}${b}`
}

function parseFontSize(size: string | undefined): number {
  if (!size) return 16
  const match = size.match(/(\d+)/)
  return match ? parseInt(match[1]) : 16
}
