// Runs inside the page. Evaluates to a function: audit(options) -> { width, scales, unchecked, notes, findings: [{ check, detail, count, where }] }
// check.mjs calls it for you. With another browser tool, evaluate: (<this file>)({ space: [4, 8], radius: [4], text: [14, 16], target: 24 })
// Any list you leave out is read from the page's own --space-*, --radius-* and --text-* custom properties.
(options = {}) => {
  const root = document.documentElement
  const width = root.clientWidth
  const findings = new Map()
  const notes = []

  const name = (el) => {
    const id = el.id ? `#${el.id}` : ''
    const cls = typeof el.className === 'string' ? el.className.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((c) => `.${c}`).join('') : ''
    return el.localName + id + cls
  }
  const add = (check, detail, el, note = '') => {
    const key = `${check}|${detail}`
    if (!findings.has(key)) findings.set(key, { check, detail, count: 0, where: [] })
    const f = findings.get(key)
    f.count++
    if (el && f.where.length < 4 && !f.where.includes(name(el) + note)) f.where.push(name(el) + note)
  }

  // Resolve tokens through a probe element so rem, calc() and var() all come back as px.
  let blocked = false
  const tokenScale = (prefix) => {
    const names = new Set()
    const collect = (style) => { for (const p of style) if (p.startsWith(prefix)) names.add(p) }
    const walk = (rules) => {
      for (const rule of rules) {
        if (rule.style) collect(rule.style)
        if (rule.cssRules) walk(rule.cssRules)
      }
    }
    collect(root.style)
    collect(document.body.style)
    for (const sheet of [...document.styleSheets, ...document.adoptedStyleSheets]) {
      try { walk(sheet.cssRules) } catch { blocked = true } // another origin, or a file opened from disk
    }
    const probe = document.body.appendChild(document.createElement('div'))
    probe.style.cssText = 'position:absolute;visibility:hidden'
    const px = []
    for (const n of names) {
      probe.style.width = ''
      probe.style.width = `var(${n})`
      const v = probe.computedStyleMap?.().get('width')
      if (v?.unit === 'px') px.push(v.value)
    }
    probe.remove()
    return px
  }
  const scale = {
    space: options.space ?? tokenScale('--space-'),
    radius: options.radius ?? tokenScale('--radius-'),
    text: options.text ?? tokenScale('--text-'),
  }
  // Tailwind 4 has one --spacing unit instead of a list; its steps are halves and wholes of that unit.
  if (!scale.space.length) {
    const [unit] = tokenScale('--spacing')
    if (unit) scale.space = Array.from({ length: 200 }, (_, i) => (i * unit) / 2)
  }
  const missing = Object.keys(scale).filter((key) => !scale[key].length)
  if (blocked && missing.length) notes.push('a stylesheet could not be read, so its tokens were not found: serve the page over http from one address, or pass the scales')
  const onScale = (list, v) => list.some((s) => Math.abs(s - v) < 0.1)

  const visible = (el) => {
    const r = el.getBoundingClientRect()
    return r.width > 1 && r.height > 1 && el.checkVisibility({ opacityProperty: true, visibilityProperty: true })
  }
  const all = [...document.body.querySelectorAll('*')].filter((el) => !el.closest('svg, script, style, iframe') && visible(el))
  const allSet = new Set(all)
  const hasText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim())
  const MEDIA = 'img, svg, video, canvas, iframe, object'
  if (!all.some(hasText) && !document.body.querySelector(MEDIA)) add('blank', 'the page shows no text or media: did it load, or did a script fail?')
  const hosts = all.filter((el) => el.shadowRoot).length
  if (hosts) notes.push(`${hosts} web component(s) use shadow DOM; their insides were not audited`)

  // 1. Viewport and horizontal overflow
  if (options.width && Math.abs(width - options.width) > 1) {
    add('overflow', `page lays out at ${width}px in a ${options.width}px window: missing or wrong <meta name="viewport">`)
  }
  if (root.scrollWidth > width + 1) add('overflow', `page scrolls sideways by ${root.scrollWidth - width}px`)
  const pageScrolls = root.scrollWidth > width + 1
  const textBox = (el) => {
    const range = document.createRange()
    range.selectNodeContents(el)
    return range.getBoundingClientRect()
  }
  for (const el of all) {
    const text = hasText(el)
    const control = el.matches('input, button, select, textarea')
    if (!text && !control && !el.matches('img, video, table, canvas')) continue
    const box = text && !control ? textBox(el) : el.getBoundingClientRect()
    let contained = false
    let fixed = null
    for (let p = el; p && p !== document.body && !contained && !fixed; p = p.parentElement) {
      const s = getComputedStyle(p)
      const clip = p.getBoundingClientRect()
      if (p !== el && /auto|scroll/.test(s.overflowX)) contained = true
      else if (/hidden|clip/.test(s.overflowX + s.overflowY) && !(p === el && control)) {
        // Partly cut is a mistake. Fully outside is usually a carousel slide or a closed panel, and images are cropped on purpose.
        const partly = clip.width > 1 && clip.height > 1 && box.right > clip.left && box.left < clip.right && box.bottom > clip.top && box.top < clip.bottom
        const across = /hidden|clip/.test(s.overflowX) && s.textOverflow !== 'ellipsis' && (box.right > clip.right + 1 || box.left < clip.left - 1)
        const down = /hidden|clip/.test(s.overflowY) && s.webkitLineClamp === 'none' && box.bottom > clip.bottom + 4
        if (partly && (text || control) && (across || down)) add('clipped', 'content is cut off', el)
        if (/hidden|clip/.test(s.overflowX)) contained = true
      }
      if (s.position === 'fixed') fixed = clip
    }
    if (contained) continue
    const edge = pageScrolls ? el.getBoundingClientRect() : box // a wide box around short text still makes the page scroll
    const shown = fixed ?? edge // a fixed bar that starts on screen counts, a closed drawer parked outside does not
    const onScreen = shown.left < width && shown.right > 0
    const past = edge.right > width + 1 || (edge.left < -1 && edge.right > 0)
    if (past && (onScreen || (pageScrolls && !fixed))) add('overflow', 'extends past the edge of the screen', el)
  }

  for (const el of all) {
    const css = getComputedStyle(el)

    // 2. Spacing off the scale. The typed map keeps `auto` and percentages, which are not mistakes.
    if (scale.space.length && !el.matches('input[type=checkbox], input[type=radio], option, br')) {
      const map = el.computedStyleMap?.()
      const props = ['padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left']
      if (/flex|grid/.test(css.display)) props.push('row-gap', 'column-gap')
      const seen = new Set()
      for (const p of props) {
        const v = map?.get(p)
        if (v?.unit !== 'px') continue
        const px = Math.abs(Math.round(v.value * 10) / 10)
        const kind = p.replace(/-(top|right|bottom|left)$/, '').replace(/^(row|column)-/, '')
        if (px <= 1 || onScale(scale.space, px) || seen.has(kind + px)) continue
        seen.add(kind + px)
        add('spacing', `${kind} ${px}px is not on the scale`, el)
      }
    }

    // 3. Radius off the scale. Full pills and circles are fine.
    if (scale.radius.length) {
      const pill = Math.min(el.offsetWidth, el.offsetHeight) / 2
      for (const v of new Set([css.borderTopLeftRadius, css.borderTopRightRadius, css.borderBottomLeftRadius, css.borderBottomRightRadius])) {
        const px = parseFloat(v)
        if (px > 0 && !v.includes('%') && px < pill && !onScale(scale.radius, px)) add('radius', `${px}px is not on the scale`, el)
      }
    }

    // 4. Font size off the scale
    if (hasText(el) || el.matches('input:not([type=checkbox], [type=radio], [type=range], [type=color]), select, textarea')) {
      const size = Math.round(parseFloat(css.fontSize) * 10) / 10
      if (scale.text.length && !onScale(scale.text, size)) add('text', `font-size ${size}px is not on the scale`, el)
    }
  }

  // 5. Small targets. As in WCAG 2.2 SC 2.5.8, links inside a sentence and links with clear space around them are exempt.
  // Small buttons and inputs are reported even when isolated.
  const target = options.target ?? 24
  const targets = all
    .filter((el) => el.matches('a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=tab], [role=menuitem], [role=switch], [role=checkbox], [role=radio], [role=link], [role=option]'))
    .map((el) => {
      const boxes = [el, ...(el.labels ?? [])].map((e) => e.getBoundingClientRect())
      return { el, box: boxes[0], w: Math.max(...boxes.map((b) => b.width)), h: Math.max(...boxes.map((b) => b.height)) }
    })
  const crowded = (t) => targets.some((o) => {
    if (o === t || o.el.contains(t.el) || t.el.contains(o.el)) return false
    const x = t.box.left + t.box.width / 2
    const y = t.box.top + t.box.height / 2
    const dx = Math.max(o.box.left - x, 0, x - o.box.right)
    const dy = Math.max(o.box.top - y, 0, y - o.box.bottom)
    return Math.hypot(dx, dy) < target / 2
  })
  for (const t of targets) {
    if (t.w >= target - 0.5 && t.h >= target - 0.5) continue
    if (t.el.localName === 'a') {
      const inSentence = getComputedStyle(t.el).display === 'inline' && [...t.el.parentElement.childNodes].some((n) => n.nodeType === 3 && n.data.trim())
      if (inSentence || !crowded(t)) continue
    }
    add('target', `under the ${target}px minimum`, t.el, ` ${Math.round(t.w)}×${Math.round(t.h)}`)
  }

  // 6. Control heights: the same kind of control, or controls sharing a row, should not differ
  const isControl = (t) => {
    if (t.el.localName !== 'a') return t.el.matches('button, select, input:not([type=checkbox], [type=radio], [type=range], [type=color]), [role=button]')
    const s = getComputedStyle(t.el)
    return s.display !== 'inline' && (s.borderTopWidth !== '0px' || !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(s.backgroundColor))
  }
  const controls = targets.filter(isControl)
  for (const group of Object.values(Object.groupBy(controls.filter((t) => t.el.className), (t) => `${t.el.localName}.${t.el.className}`))) {
    const hs = group.map((t) => t.box.height)
    if (Math.max(...hs) - Math.min(...hs) > 1) add('controls', `same class, heights from ${Math.round(Math.min(...hs))} to ${Math.round(Math.max(...hs))}px`, group[0].el)
  }
  for (const a of controls) {
    const next = controls
      .filter((b) => {
        const gap = b.box.left - a.box.right
        const overlap = Math.min(a.box.bottom, b.box.bottom) - Math.max(a.box.top, b.box.top)
        return b !== a && gap >= -1 && gap < 32 && overlap >= Math.min(a.box.height, b.box.height) / 2
      })
      .sort((x, y) => x.box.left - y.box.left)[0]
    if (next && Math.abs(a.box.height - next.box.height) > 1) add('controls', `${Math.round(a.box.height)}px high next to ${Math.round(next.box.height)}px`, next.el)
  }

  // 7. Text contrast (WCAG 1.4.3), where the background is a plain colour. Text over images and overlays needs your eyes.
  const ctx = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })
  const rgba = (color) => {
    ctx.clearRect(0, 0, 1, 1)
    ctx.fillStyle = color
    ctx.fillRect(0, 0, 1, 1)
    return [...ctx.getImageData(0, 0, 1, 1).data]
  }
  const luminance = (c) => {
    const [r, g, b] = c.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const blend = (top, under) => under.map((v, i) => (i === 3 ? 255 : top[i] * (top[3] / 255) + v * (1 - top[3] / 255)))
  const probe = root.appendChild(document.createElement('div'))
  probe.style.backgroundColor = 'Canvas'
  const canvas = rgba(getComputedStyle(probe).backgroundColor) // dark when the page opts into a dark color-scheme
  probe.remove()
  const paints = (s) => s.backgroundImage !== 'none' || rgba(s.backgroundColor)[3] > 0
  const painters = [...document.body.querySelectorAll(MEDIA), ...all.filter((el) => paints(getComputedStyle(el)))]
    .map((el) => ({ el, box: el.getBoundingClientRect() }))
  const overlay = (el, pseudo) => {
    const s = getComputedStyle(el, pseudo)
    return !/^(none|normal)$/.test(s.content) && /absolute|fixed/.test(s.position) && paints(s)
  }
  const background = (el, box) => {
    const x = box.left + box.width / 2
    const y = box.top + box.height / 2
    if (painters.some((p) => p.box.left <= x && p.box.right >= x && p.box.top <= y && p.box.bottom >= y && !p.el.contains(el) && !el.contains(p.el))) return null
    const layers = []
    for (let p = el; p; p = p.parentElement) {
      const s = getComputedStyle(p)
      if (s.backgroundImage !== 'none' || s.opacity !== '1' || overlay(p, '::before') || overlay(p, '::after')) return null
      const c = rgba(s.backgroundColor)
      if (c[3] > 0) layers.push(c)
      if (c[3] === 255) break
    }
    return layers.reduceRight((under, top) => blend(top, under), canvas)
  }
  let unchecked = 0
  for (const el of all) {
    const field = el.matches('input:not([type=checkbox], [type=radio], [type=range], [type=color], [type=file]), textarea, select')
    if (!(hasText(el) || (field && (el.value || el.placeholder))) || el.closest(':disabled, [aria-disabled=true], [aria-hidden=true]')) continue
    const css = getComputedStyle(el)
    const color = field && !el.value ? getComputedStyle(el, '::placeholder').color : css.color
    const bg = background(el, field ? el.getBoundingClientRect() : textBox(el))
    if (!bg) { unchecked++; continue }
    const [hi, lo] = [luminance(blend(rgba(color), bg).slice(0, 3)), luminance(bg.slice(0, 3))].sort((a, b) => b - a)
    const ratio = (hi + 0.05) / (lo + 0.05)
    const size = parseFloat(css.fontSize)
    const need = size >= 24 || (size >= 18.66 && Number(css.fontWeight) >= 700) ? 3 : 4.5
    if (ratio < need) add('contrast', `${(Math.floor(ratio * 10) / 10).toFixed(1)}:1, needs ${need}:1`, el)
  }
  if (unchecked) notes.push(`${unchecked} text(s) overlap an image, gradient, overlay or scrolled-away area: judge their contrast by eye`)

  // 8. Siblings that nearly line up: 1 to 3px off, and not deliberately centred or matched on the other edge
  const near = (a, b) => { const d = Math.abs(a - b); return d >= 0.9 && d <= 3.1 }
  const same = (a, b) => Math.abs(a - b) < 0.6
  for (const parent of [document.body, ...all]) {
    const kids = [...parent.children].filter((k) => allSet.has(k) && !/^(inline|contents)$/.test(getComputedStyle(k).display) && !/absolute|fixed/.test(getComputedStyle(k).position))
    const baseline = /baseline/.test(getComputedStyle(parent).alignItems)
    for (let i = 1; i < kids.length; i++) {
      const a = kids[i - 1].getBoundingClientRect()
      const b = kids[i].getBoundingClientRect()
      const stacked = b.top >= a.bottom - 1
      const sideBySide = b.left >= a.right - 1 && b.top < a.bottom
      if (stacked && near(a.left, b.left) && !same(a.right, b.right) && !same(a.left + a.right, b.left + b.right)) {
        add('alignment', `left edges ${Math.abs(a.left - b.left).toFixed(0)}px apart`, kids[i])
      }
      if (sideBySide && !baseline && near(a.top, b.top) && !same(a.bottom, b.bottom) && !same(a.top + a.bottom, b.top + b.bottom)) {
        add('alignment', `top edges ${Math.abs(a.top - b.top).toFixed(0)}px apart`, kids[i])
      }
    }
  }

  // 9. A page title in the header should start on the same line as the content below it
  const header = all.find((el) => el.matches('header, [role=banner]') && !el.parentElement.closest('article, section, aside, dialog') && el.querySelector('h1'))
  const title = header?.querySelector('h1')
  if (title && allSet.has(title) && title.textContent.trim() && !title.closest('a') && !title.querySelector('a')) { // a linked h1 is the site's logo
    const rtl = getComputedStyle(header).direction === 'rtl'
    const start = (r) => (rtl ? width - r.right : r.left)
    const loose = (el) => { for (let p = el; p && p !== header && p !== document.body; p = p.parentElement) if (/absolute|fixed/.test(getComputedStyle(p).position)) return true; return false }
    // Where text, media and painted boxes start. Centred and end-aligned text has no starting line, and a band that touches the screen edge does not count, only what is in it.
    const edges = (scope) => [scope, ...scope.querySelectorAll('*')].flatMap((el) => {
      if (loose(el) || el.parentElement.closest('svg')) return []
      if (el.matches(MEDIA)) return visible(el) ? [start(el.getBoundingClientRect())] : []
      if (!allSet.has(el)) return []
      const s = getComputedStyle(el)
      const out = []
      if (hasText(el) && !['center', 'end', rtl ? 'left' : 'right'].includes(s.textAlign)) out.push(start(textBox(el)))
      if (el !== header && (paints(s) || (s.borderTopWidth !== '0px' && rgba(s.borderTopColor)[3] > 0))) out.push(start(el.getBoundingClientRect()))
      return out
    }).filter((x) => x >= 1)
    const pinned = getComputedStyle(header).position === 'fixed'
    const bottom = header.getBoundingClientRect().bottom
    const below = []
    for (let p = header; p !== document.body && !below.length; p = p.parentElement) {
      for (let k = p.nextElementSibling; k; k = k.nextElementSibling) {
        if (allSet.has(k) && !k.matches('nav, footer') && (pinned || k.getBoundingClientRect().top >= bottom - 1)) below.push(k)
      }
    }
    const side = [...document.body.querySelectorAll('nav, aside')].some((el) => {
      const r = el.getBoundingClientRect()
      return allSet.has(el) && !header.contains(el) && r.height > r.width && r.bottom > bottom && start(r) < width / 2 && below.some((k) => k === el || k.contains(el) || k.previousElementSibling === el)
    })
    const from = Math.min(...edges(header))
    const to = Math.min(...below.flatMap(edges))
    const off = Math.abs(from - to)
    const text = textBox(title)
    const centred = Math.abs(text.left + text.right - width) <= 8
    // An unpainted table or list has its own indent, so a container that starts on the title's line is enough.
    const indent = off <= 24 && below.flatMap((k) => [k, ...k.querySelectorAll('*')]).filter((el) => allSet.has(el)).some((el) => {
      const s = getComputedStyle(el)
      const x = start(el.getBoundingClientRect())
      return [x, x + parseFloat(rtl ? s.paddingRight : s.paddingLeft) + parseFloat(rtl ? s.borderRightWidth : s.borderLeftWidth)].some((v) => Math.abs(v - from) <= 4)
    })
    // shortcut: past an eighth of the screen it is taken for a deliberate narrow column, so a very wide mismatch is left to the eye.
    if (off > 4 && off <= width / 8 && !side && !centred && !indent && ![text, header.getBoundingClientRect()].some((r) => Math.abs(start(r) - to) <= 4)) {
      add('alignment', `the page title's header starts at ${Math.round(from)}px and the content below it at ${Math.round(to)}px`, header)
    }
  }

  // 10. Text too small to read. An SVG scales its text with the drawing, so measure the size on screen.
  const SMALLEST = 10 // Apple's macOS minimum; its iOS minimum is 11
  const tooSmall = (el, size) => size > 0 && size < SMALLEST - 0.05 && /[\p{L}\d]/u.test(el.textContent) && !el.closest('sup, sub, rt, math, [aria-hidden=true]')
  for (const el of all) {
    const size = parseFloat(getComputedStyle(el).fontSize)
    if (hasText(el) && tooSmall(el, size)) add('text', `${size.toFixed(1)}px is too small to read`, el)
  }
  for (const el of document.body.querySelectorAll('svg text, svg tspan, svg textPath, svg foreignObject *')) {
    if (!hasText(el) || !visible(el) || !visible(el.closest('svg'))) continue
    const m = (el.getScreenCTM ? el : el.closest('foreignObject')).getScreenCTM()
    if (!m) continue
    const size = parseFloat(getComputedStyle(el).fontSize) * Math.min(Math.hypot(m.a, m.b), Math.hypot(m.c, m.d))
    if (tooSmall(el, size)) add('text', `SVG text shows at ${size.toFixed(1)}px: too small to read`, el)
  }

  // 11. Heading order: a lower level should not look bigger than a higher one
  const sizes = {}
  for (const h of all.filter((el) => /^h[1-6]$/.test(el.localName))) {
    const level = Number(h.localName[1])
    const size = parseFloat(getComputedStyle(h).fontSize)
    sizes[level] = { min: Math.min(size, sizes[level]?.min ?? Infinity), max: Math.max(size, sizes[level]?.max ?? 0) }
  }
  const levels = Object.keys(sizes).map(Number).sort()
  for (let i = 1; i < levels.length; i++) {
    const [hi, lo] = [levels[i - 1], levels[i]]
    if (sizes[lo].max > sizes[hi].min) add('hierarchy', `an h${lo} (${sizes[lo].max}px) is larger than an h${hi} (${sizes[hi].min}px)`)
  }

  // One figure may lead a page. Several that are all clearly larger than the title hide what the page is about.
  if (sizes[1]) {
    const isFigure = (text) => /^(\p{Lu}{1,3}\p{Sc}\s?|\p{Lu}{3}\s)?[^\p{L}\d]*\d[^\p{L}\n]*\p{L}*$/u.test(text.trim())
    const whole = (el) => { while (el.parentElement !== document.body && isFigure(el.parentElement.innerText)) el = el.parentElement; return el } // $1,204 and .50 may be two elements
    const px = (el) => parseFloat(getComputedStyle(el).fontSize)
    const large = all.filter((el) => px(el) > sizes[1].max * 1.2
      && isFigure([...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join(''))
      && !el.closest('h1, h2, h3, h4, h5, h6, ol, button, time, [aria-hidden=true]')
      && !/\/\s*(mo|month|yr|year|user|seat)\b|\bper\b/i.test(el.parentElement.textContent)) // plan prices are meant to be large
    const figures = [...new Set(large.map(whole))]
    const steps = figures.every((el, i) => Number(el.innerText) === i + 1) // 1, 2, 3 or 01, 02, 03
    if (figures.length > 1 && !steps) {
      const detail = `several figures (up to ${Math.max(...large.map(px))}px) are larger than the page title (${sizes[1].max}px)`
      for (const el of figures) add('hierarchy', detail, el)
    }
  }

  const scales = Object.fromEntries(Object.entries(scale).map(([key, list]) => [key, {
    from: options[key] ? 'you' : 'page tokens',
    px: [...new Set(list.map((v) => Math.round(v * 10) / 10))].sort((a, b) => a - b),
  }]))
  return { width, scales, unchecked: missing, notes, findings: [...findings.values()] }
}
