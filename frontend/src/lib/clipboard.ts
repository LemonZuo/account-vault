/**
 * 复制文本到剪贴板，失败时抛出异常。
 * navigator.clipboard 仅在 HTTPS / localhost 下可用，通过内网 HTTP 访问时退回 execCommand。
 */
export async function copyText(text: string): Promise<void> {
  if (window.isSecureContext && navigator.clipboard) {
    await navigator.clipboard.writeText(text)
    return
  }

  const active = document.activeElement
  const el = document.createElement('textarea')
  el.value = text
  el.readOnly = true // 避免移动端弹出键盘
  el.style.position = 'fixed'
  el.style.top = '0'
  el.style.left = '0'
  el.style.opacity = '0'
  el.style.fontSize = '16px' // 避免 iOS 聚焦时自动放大页面
  document.body.appendChild(el)
  try {
    el.focus({ preventScroll: true })
    el.select()
    el.setSelectionRange(0, text.length)
    if (!document.execCommand('copy')) throw new Error('copy rejected')
  } finally {
    el.remove()
    if (active instanceof HTMLElement) active.focus({ preventScroll: true })
  }
}
