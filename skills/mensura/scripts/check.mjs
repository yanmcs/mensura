#!/usr/bin/env node
// Screenshots a page at several widths and audits its layout. No dependencies: Node 22+ and any Chromium browser.
import { spawn } from 'node:child_process'
import { existsSync, globSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { delimiter, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'

const HELP = `Usage: node check.mjs <url or .html file> [options]

  --out <dir>       where screenshots go (default: a new temp folder)
  --widths <list>   window widths in px (default: 375,768,1280)
  --space <list>    allowed spacing in px   (default: the page's --space-* tokens)
  --radius <list>   allowed radii in px     (default: the page's --radius-* tokens)
  --text <list>     allowed font sizes, px  (default: the page's --text-* tokens)
  --target <px>     smallest allowed click target (default: 24)
  --scheme <name>   light or dark           (default: light)
  --wait <ms>       extra time after load   (default: 800)

Set CHROME_PATH if no browser is found. Exit code: 0 clean, 1 findings, 2 could not run.`

const SLICE = 1400
const MAX_SLICES = 12

function findBrowser() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH
  const mac = ['Google Chrome', 'Chromium', 'Microsoft Edge', 'Brave Browser'].map((n) => `/Applications/${n}.app/Contents/MacOS/${n}`)
  const win = [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA].filter(Boolean)
    .flatMap((d) => [join(d, 'Google/Chrome/Application/chrome.exe'), join(d, 'Microsoft/Edge/Application/msedge.exe')])
  const path = (process.env.PATH ?? '').split(delimiter)
    .flatMap((d) => ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge'].map((n) => join(d, n)))
  const caches = [process.env.PLAYWRIGHT_BROWSERS_PATH, join(homedir(), 'Library/Caches/ms-playwright'), join(homedir(), '.cache/ms-playwright')].filter(Boolean)
    .flatMap((d) => globSync('chromium*/*/{chrome,headless_shell,chrome-headless-shell}', { cwd: d }).map((f) => join(d, f)))
  return [...mac, ...win, ...path, ...caches].find((p) => existsSync(p))
}

async function launch(profile) {
  const bin = findBrowser()
  if (!bin) throw new Error('No Chrome, Chromium or Edge found. Install one, or set CHROME_PATH.')
  const args = ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', 'about:blank']
  if (process.getuid?.() === 0) args.unshift('--no-sandbox') // Chrome refuses to start as root otherwise (containers)
  const child = spawn(bin, args, { stdio: ['ignore', 'ignore', 'pipe'] })
  const endpoint = await new Promise((ok, fail) => {
    let log = ''
    const timer = setTimeout(() => fail(new Error(`Browser did not start in 20s.\n${log}`)), 20_000)
    child.on('error', fail)
    child.on('exit', (code) => fail(new Error(`Browser exited with code ${code}.\n${log}`)))
    child.stderr.on('data', (d) => {
      log += d
      const m = log.match(/DevTools listening on (ws:\S+)/)
      if (m) { clearTimeout(timer); ok(m[1]) }
    })
  }).catch((e) => { child.kill(); throw e })
  return { child, endpoint }
}

async function connect(endpoint, onEvent) {
  const ws = new WebSocket(endpoint)
  await new Promise((ok, fail) => { ws.onopen = ok; ws.onerror = () => fail(new Error('Could not connect to the browser.')) })
  let id = 0
  const calls = new Map()
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data)
    if (!m.id) return onEvent(m)
    const call = calls.get(m.id)
    if (!call) return // answered after its timeout
    const { ok, fail, timer } = call
    clearTimeout(timer)
    calls.delete(m.id)
    m.error ? fail(new Error(m.error.message)) : ok(m.result)
  }
  ws.onclose = () => { for (const c of calls.values()) { clearTimeout(c.timer); c.fail(new Error('The browser closed early.')) } }
  const send = (method, params = {}, sessionId) => new Promise((ok, fail) => {
    const n = ++id
    const timer = setTimeout(() => { calls.delete(n); fail(new Error(`The page did not respond within 20s (${method}). It may be stuck in a loop, or the server never answered.`)) }, 20_000)
    calls.set(n, { ok, fail, timer })
    ws.send(JSON.stringify({ id, method, params, sessionId }))
  })
  return { send, close: () => ws.close() }
}

async function main() {
  const { values: o, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      out: { type: 'string' }, widths: { type: 'string', default: '375,768,1280' },
      space: { type: 'string' }, radius: { type: 'string' }, text: { type: 'string' },
      target: { type: 'string', default: '24' }, scheme: { type: 'string', default: 'light' }, wait: { type: 'string', default: '800' },
      help: { type: 'boolean', short: 'h' },
    },
  })
  if (o.help || positionals.length !== 1) { console.log(HELP); return o.help ? 0 : 2 }

  const numbers = (flag) => o[flag]?.split(',').map((s) => {
    const n = Number(s)
    if (!s.trim() || !(n >= 0)) throw new Error(`--${flag} needs numbers separated by commas, got "${o[flag]}".`)
    return n
  })
  const widths = numbers('widths')
  if (widths.some((w) => w < 1)) throw new Error('--widths must be 1 or more.')
  if (!/^(light|dark)$/.test(o.scheme)) throw new Error('--scheme is light or dark.')
  const [target] = numbers('target')
  const [wait] = numbers('wait')
  const options = { space: numbers('space'), radius: numbers('radius'), text: numbers('text'), target }
  const url = existsSync(positionals[0]) ? pathToFileURL(resolve(positionals[0])).href : positionals[0]
  if (!/^(https?|file):\/\//.test(url) || !URL.canParse(url)) throw new Error(`"${url}" is not an existing file or a full URL such as http://localhost:3000.`)
  let out

  const audit = readFileSync(new URL('./audit.js', import.meta.url), 'utf8').replace(/^\/\/.*\n/gm, '')
  const profile = mkdtempSync(join(tmpdir(), 'ui-check-profile-'))
  let child, cdp
  const seen = new Set()
  const unchecked = new Map()
  // `finally` does not run on a signal, and agents often kill slow commands: do not leave a browser behind.
  for (const [signal, code] of [['SIGINT', 130], ['SIGTERM', 143], ['SIGHUP', 129]]) {
    process.once(signal, () => {
      child?.kill('SIGKILL')
      setTimeout(() => { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); process.exit(code) }, 200)
    })
  }
  try {
    const browser = await launch(profile)
    child = browser.child
    let page = {}
    cdp = await connect(browser.endpoint, ({ method, params, sessionId }) => {
      if (method === 'Page.javascriptDialogOpening') cdp.send('Page.handleJavaScriptDialog', { accept: true }, sessionId).catch(() => {})
      if (method === 'Network.responseReceived' && params.type === 'Document' && params.frameId === page.frame) page.status = params.response.status
      if (method === 'Runtime.exceptionThrown') page.error ??= (params.exceptionDetails.exception?.description ?? params.exceptionDetails.text).split('\n')[0]
    })
    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' })
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true })
    const send = (method, params) => cdp.send(method, params, sessionId)
    const evaluate = async (expression) => {
      const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text)
      return r.result.value
    }
    await Promise.all(['Page.enable', 'Runtime.enable', 'Network.enable'].map((m) => send(m)))
    await send('Emulation.setScrollbarsHidden', { hidden: true })
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }, { name: 'prefers-color-scheme', value: o.scheme }] })

    for (const width of widths) {
      const height = width < 768 ? 812 : 900
      await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 768 })
      page = { frame: targetId } // the main frame has the same id as its target
      const nav = await send('Page.navigate', { url })
      if (nav.errorText) throw new Error(`Could not open ${url}: ${nav.errorText}`)
      const notes = []
      for (let i = 0; await evaluate('document.readyState') !== 'complete'; i++) {
        if (i === 100) { notes.push('still loading after 10s; audited as it was'); break }
        await new Promise((ok) => setTimeout(ok, 100))
      }
      if (page.status >= 400) throw new Error(`${url} answered with HTTP ${page.status}.`)
      if (!await evaluate('document.body instanceof HTMLElement')) throw new Error(`${url} is not an HTML page.`)
      // Scroll through once so lazy images and reveal-on-scroll content are present in the full-page shot.
      await evaluate(`(async () => {
        await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 3000))])
        for (let y = 0; y < Math.min(document.body.scrollHeight, 20000); y += innerHeight) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)) }
        scrollTo(0, 0)
        await new Promise(r => setTimeout(r, ${wait}))
      })()`)
      const { findings, scales, unchecked: missing, notes: auditNotes } = await evaluate(`(${audit.trim()})(${JSON.stringify({ ...options, width })})`)
      notes.push(...auditNotes)
      for (const key of missing) unchecked.set(key, [...(unchecked.get(key) ?? []), width])
      const finalUrl = await evaluate('location.href')
      if (finalUrl.split('#')[0] !== new URL(url).href.split('#')[0]) notes.push(`redirected to ${finalUrl}`)
      if (page.error) notes.push(`script error on the page: ${page.error}`)
      // App shells scroll inside an element, so the page itself is one screen tall. Grow the window to show it all.
      const hidden = await evaluate(`Math.max(0, ...[...document.body.querySelectorAll('*')].filter((e) => /auto|scroll/.test(getComputedStyle(e).overflowY) && e.clientWidth * e.clientHeight > innerWidth * innerHeight / 2).map((e) => e.scrollHeight - e.clientHeight))`)
      if (hidden > 0) {
        await send('Emulation.setDeviceMetricsOverride', { width, height: Math.min(height + hidden, SLICE * MAX_SLICES), deviceScaleFactor: 1, mobile: width < 768 })
        await evaluate('new Promise((r) => setTimeout(r, 200))')
        notes.push('the page scrolls inside an element; the window was made taller to capture all of it')
      }
      const { cssContentSize } = await send('Page.getLayoutMetrics')
      if (!out) {
        out = o.out ? resolve(o.out) : mkdtempSync(join(tmpdir(), 'ui-check-'))
        mkdirSync(out, { recursive: true })
      }
      for (const old of readdirSync(out)) if (new RegExp(`^${width}-\\d+\\.png$`).test(old)) rmSync(join(out, old))
      // On phones, sideways overflow zooms the page out and inflates the reported height; the document's own height is the real one.
      const documentHeight = await evaluate('Math.max(document.body.scrollHeight, Math.ceil(document.documentElement.getBoundingClientRect().height))')
      const pageHeight = Math.max(Math.min(cssContentSize.height, documentHeight), height)
      console.log(`\n${width}px`)
      // Slices, because a tall image is scaled down when an agent opens it and small text becomes unreadable.
      for (let i = 0; i < Math.min(Math.ceil(pageHeight / SLICE), MAX_SLICES); i++) {
        const clip = { x: 0, y: i * SLICE, width, height: Math.min(SLICE, pageHeight - i * SLICE), scale: 1 }
        const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip })
        const file = join(out, `${width}-${i + 1}.png`)
        writeFileSync(file, Buffer.from(shot.data, 'base64'))
        console.log(`  ${file}`)
      }
      if (pageHeight > SLICE * MAX_SLICES) notes.push(`screenshots stop at ${SLICE * MAX_SLICES}px; the page is ${Math.round(pageHeight)}px tall`)
      if (width === widths[0]) {
        for (const [key, s] of Object.entries(scales)) if (s.px.length) console.log(`  ${key.padEnd(10)} scale from ${s.from}: ${s.px.length > 24 ? `${s.px.slice(0, 6).join(', ')} … ${s.px.at(-1)}` : s.px.join(', ')}`)
      }
      for (const n of notes) console.log(`  note       ${n}`)
      if (!findings.length) console.log('  no findings')
      let repeated = 0
      for (const f of findings) {
        const line = `  ${f.check.padEnd(10)} ${f.detail}${f.count > 1 ? ` ×${f.count}` : ''}${f.where.length ? `  [${f.where.join(', ')}]` : ''}`
        if (seen.has(line)) { repeated++; continue }
        seen.add(line)
        console.log(line)
      }
      if (repeated) console.log(`  (and ${repeated} already listed above)`)
    }
  } finally {
    cdp?.close()
    if (child && child.exitCode === null) {
      const gone = new Promise((ok) => child.once('exit', ok))
      child.kill('SIGKILL')
      await gone
    }
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 })
  }
  if (unchecked.size) {
    const list = [...unchecked].map(([key, at]) => (at.length < widths.length ? `${key} (at ${at.join(', ')}px)` : key)).join(', ')
    const keys = [...unchecked.keys()]
    console.log(`\nNot checked: ${list} values, because no ${keys.map((k) => `--${k}-*`).join(', ')} tokens in px were found. To check them, pass the project's own values: ${keys.map((k) => `--${k} <list>`).join(' ')}`)
  }
  console.log(`\n${seen.size ? `${seen.size} finding(s).` : unchecked.size ? 'No findings in what was checked.' : 'Audit clean.'} Now look at the screenshots: this cannot judge hierarchy, balance or taste.`)
  return seen.size ? 1 : 0
}

main().then((code) => { process.exitCode = code }, (e) => { console.error(`check.mjs: ${e.message}`); process.exitCode = 2 })
