const port = process.argv[2] || '9333'
const baseUrl = process.argv[3] || 'http://127.0.0.1:5173/'
const pages = await fetch(`http://127.0.0.1:${port}/json/list`).then((response) => response.json())
const page = pages.find((item) => item.type === 'page')

if (!page) throw new Error('No Chrome page target found')

const socket = new WebSocket(page.webSocketDebuggerUrl)
const pending = new Map()
let messageId = 0

socket.onmessage = (event) => {
  const message = JSON.parse(event.data)
  if (!message.id || !pending.has(message.id)) return
  const { resolve, reject } = pending.get(message.id)
  pending.delete(message.id)
  if (message.error) reject(new Error(message.error.message))
  else resolve(message.result)
}

await new Promise((resolve, reject) => {
  socket.onopen = resolve
  socket.onerror = reject
})

const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++messageId
  pending.set(id, { resolve, reject })
  socket.send(JSON.stringify({ id, method, params }))
})

const wait = (duration) => new Promise((resolve) => setTimeout(resolve, duration))

await send('Page.enable')
await send('Runtime.enable')
await send('Emulation.setEmulatedMedia', {
  features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
})

const viewports = [
  { width: 1440, height: 900 },
  { width: 1055, height: 792 },
  { width: 768, height: 800 },
  { width: 390, height: 844 },
]

const auditExpression = `(() => {
  const visible = (element) => {
    const style = getComputedStyle(element)
    const rect = element.getBoundingClientRect()
    return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) > 0 && rect.width > 1 && rect.height > 1
  }
  const rect = (selector, scope = document) => {
    const element = scope.querySelector(selector)
    if (!element || !visible(element)) return null
    const box = element.getBoundingClientRect()
    return { selector, left: box.left, top: box.top, right: box.right, bottom: box.bottom, width: box.width, height: box.height }
  }
  const intersects = (a, b) => a && b && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2
  const issues = []

  if (document.documentElement.scrollWidth > document.documentElement.clientWidth + 2) {
    issues.push({ type: 'page-horizontal-overflow', amount: document.documentElement.scrollWidth - document.documentElement.clientWidth })
    document.querySelectorAll('body *').forEach((element) => {
      if (!visible(element) || element.matches('.hero h1, .section-ghost-title, .side-note, .opening-sequence, .cursor-glow, svg')) return
      const box = element.getBoundingClientRect()
      if (box.right > document.documentElement.clientWidth + 2 || box.left < -2) {
        issues.push({
          type: 'outside-viewport',
          element: typeof element.className === 'string' ? element.className : element.tagName,
          text: element.textContent.trim().slice(0, 36),
          left: Math.round(box.left),
          right: Math.round(box.right),
        })
      }
    })
  }

  const ignored = '.hero h1, .section-ghost-title, .side-note, .opening-sequence, svg'
  document.querySelectorAll('p, span, a, button, h1, h2, h3, li, small, b, strong').forEach((element) => {
    if (!visible(element) || element.matches(ignored)) return
    if (element.clientWidth && element.scrollWidth > element.clientWidth + 3) {
      issues.push({ type: 'text-horizontal-clipping', element: element.className || element.tagName, text: element.textContent.trim().slice(0, 48), amount: element.scrollWidth - element.clientWidth })
    }
    if (element.clientHeight && element.scrollHeight > element.clientHeight + 3) {
      issues.push({ type: 'text-vertical-clipping', element: element.className || element.tagName, text: element.textContent.trim().slice(0, 48), amount: element.scrollHeight - element.clientHeight })
    }
  })

  const heroSelectors = ['.hero h1', '.hero-microcopy', '.hero-metric', '.hero-project-cta', '.hero-manifesto']
  const heroRects = heroSelectors.map((selector) => rect(selector))
  for (let i = 0; i < heroRects.length; i += 1) {
    for (let j = i + 1; j < heroRects.length; j += 1) {
      if (intersects(heroRects[i], heroRects[j])) issues.push({ type: 'hero-overlap', a: heroRects[i].selector, b: heroRects[j].selector })
    }
  }

  document.querySelectorAll('.project').forEach((project, index) => {
    const visual = rect('.project-visual', project)
    const info = rect('.project-info', project)
    if (intersects(visual, info)) issues.push({ type: 'project-column-overlap', project: index + 1 })
  })

  const abilityCards = [...document.querySelectorAll('.ability-card')].filter(visible).map((element) => element.getBoundingClientRect())
  for (let i = 0; i < abilityCards.length; i += 1) {
    for (let j = i + 1; j < abilityCards.length; j += 1) {
      if (intersects(abilityCards[i], abilityCards[j])) issues.push({ type: 'ability-card-overlap', a: i + 1, b: j + 1 })
    }
  }

  return { viewport: [innerWidth, innerHeight], pageWidth: document.documentElement.scrollWidth, issues }
})()`

for (const viewport of viewports) {
  await send('Emulation.setDeviceMetricsOverride', { ...viewport, deviceScaleFactor: 1, mobile: viewport.width < 600 })
  await send('Page.navigate', { url: `${baseUrl}?layout-audit=1#audit` })
  await wait(1600)
  const result = await send('Runtime.evaluate', { expression: auditExpression, returnByValue: true })
  console.log(JSON.stringify(result.result.value))
}

socket.close()
