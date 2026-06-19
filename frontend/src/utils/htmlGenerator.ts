import { LayoutConfig } from '../types'

export function generateStyledHTML(content: string, config: LayoutConfig): string {
  const lines = content.split('\n')
  let html = ''

  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed) {
      html += `<p style="margin: 0; height: ${config.paragraphSpacing}px;"></p>\n`
      continue
    }

    // 标题
    if (trimmed.startsWith('# ')) {
      const text = trimmed.replace('# ', '')
      html += `<h1 style="${getHeadingStyle(config, 1)}">${text}</h1>\n`
    } else if (trimmed.startsWith('## ')) {
      const text = trimmed.replace('## ', '')
      html += `<h2 style="${getHeadingStyle(config, 2)}">${text}</h2>\n`
    } else if (trimmed.startsWith('### ')) {
      const text = trimmed.replace('### ', '')
      html += `<h3 style="${getHeadingStyle(config, 3)}">${text}</h3>\n`
    }
    // 引用
    else if (trimmed.startsWith('> ')) {
      const text = trimmed.replace('> ', '')
      html += `<blockquote style="${getQuoteStyle(config)}">${text}</blockquote>\n`
    }
    // 分割线
    else if (trimmed === '---' || trimmed === '***') {
      html += `<hr style="${getDividerStyle(config)}" />\n`
    }
    // 列表
    else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      const text = trimmed.replace(/^[-*] /, '')
      html += `<li style="${getListStyle(config)}">${text}</li>\n`
    }
    // 普通段落
    else {
      html += `<p style="${getParagraphStyle(config)}">${trimmed}</p>\n`
    }
  }

  return `<div style="${getContainerStyle(config)}">${html}</div>`
}

function getContainerStyle(config: LayoutConfig): string {
  return `
    max-width: 680px;
    margin: 0 auto;
    padding: ${config.padding}px;
    background-color: ${config.backgroundColor};
    color: ${config.textColor};
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
    line-height: ${config.lineHeight};
    font-size: ${config.fontSize}px;
  `.replace(/\s+/g, ' ').trim()
}

function getParagraphStyle(config: LayoutConfig): string {
  return `
    margin: 0 0 ${config.paragraphSpacing}px 0;
    text-align: justify;
    word-break: break-all;
  `.replace(/\s+/g, ' ').trim()
}

function getHeadingStyle(config: LayoutConfig, level: number): string {
  const sizes = config.headingSizes
  const size = level === 1 ? sizes.h1 : level === 2 ? sizes.h2 : sizes.h3
  return `
    margin: ${config.paragraphSpacing * 1.5}px 0 ${config.paragraphSpacing}px 0;
    font-size: ${size}px;
    font-weight: bold;
    color: ${config.primaryColor};
    line-height: 1.4;
  `.replace(/\s+/g, ' ').trim()
}

function getQuoteStyle(config: LayoutConfig): string {
  const base = `
    margin: ${config.paragraphSpacing}px 0;
    padding: 16px 20px;
    font-size: ${config.fontSize * 0.95}px;
    line-height: ${config.lineHeight};
  `.replace(/\s+/g, ' ').trim()

  if (config.quoteStyle === 'border') {
    return `${base}; border-left: 4px solid ${config.primaryColor}; background-color: ${config.backgroundColor === '#ffffff' ? '#f8f9fa' : adjustColor(config.backgroundColor, -10)};`
  } else if (config.quoteStyle === 'background') {
    return `${base}; background-color: ${adjustColor(config.primaryColor, 45)}; border-radius: 8px;`
  } else {
    return `${base}; font-style: italic; color: ${adjustColor(config.textColor, 40)};`
  }
}

function getDividerStyle(config: LayoutConfig): string {
  const styles: Record<string, string> = {
    solid: 'border-top: 1px solid #e5e7eb;',
    dashed: 'border-top: 1px dashed #e5e7eb;',
    dotted: 'border-top: 2px dotted #e5e7eb;',
  }
  return `
    margin: ${config.paragraphSpacing * 1.5}px 0;
    border: none;
    ${styles[config.dividerStyle]}
  `.replace(/\s+/g, ' ').trim()
}

function getListStyle(config: LayoutConfig): string {
  return `
    margin: 0 0 ${config.paragraphSpacing / 2}px 0;
    list-style-type: ${config.listStyle};
    margin-left: 20px;
  `.replace(/\s+/g, ' ').trim()
}

// 辅助函数：调整颜色亮度
function adjustColor(color: string, amount: number): string {
  const hex = color.replace('#', '')
  const r = Math.min(255, Math.max(0, parseInt(hex.substring(0, 2), 16) + amount))
  const g = Math.min(255, Math.max(0, parseInt(hex.substring(2, 4), 16) + amount))
  const b = Math.min(255, Math.max(0, parseInt(hex.substring(4, 6), 16) + amount))
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
}
