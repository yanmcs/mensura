import assert from 'node:assert/strict'
import { execFile, spawn } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, describe, test } from 'node:test'
import { fileURLToPath } from 'node:url'

const path = (p) => fileURLToPath(new URL(p, import.meta.url))
const dir = mkdtempSync(join(tmpdir(), 'ui-check-pages-'))
after(() => rmSync(dir, { recursive: true, force: true }))
const run = (...args) => new Promise((ok) => {
  execFile(process.execPath, [path('../skills/mensura/scripts/check.mjs'), ...args], { env: { ...process.env, TMPDIR: dir, TEMP: dir } }, (error, stdout, stderr) => {
    ok({ code: error?.code ?? 0, text: stdout + stderr })
  })
})

writeFileSync(join(dir, 'tokens.css'), ':root{--space-4:16px}')
let n = 0
const page = (html, head = '') => {
  const file = join(dir, `${++n}.html`)
  writeFileSync(file, `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>t</title><style>:root{--space-4:16px;--radius-2:8px;--text-2:16px}*{margin:0;box-sizing:border-box}body{font:16px/1.5 sans-serif}button,input{font:inherit}</style>${head}</head><body>${html}</body></html>`)
  return file
}
const cases = [
  ['white text over an image is left to the eye', '<div style="position:relative;height:200px"><canvas style="position:absolute;inset:0;background:#000"></canvas><h1 style="position:relative;color:#fff;font-size:16px">Hero</h1></div>', 0, /judge their contrast by eye/],
  ['a dark color-scheme has a dark canvas', '<p>Readable</p>', 0, /no findings/, '<style>:root{color-scheme:dark}</style>'],
  ['translucent text is measured', '<p style="color:rgb(0 0 0 / 25%)">Pale</p>', 1, /contrast/],
  ['content cut off by an ancestor', '<main style="overflow:hidden"><button style="width:700px;height:48px">Wide</button></main>', 1, /clipped/],
  ['a hidden carousel slide is fine', '<div style="overflow:hidden;width:300px;display:flex"><p style="flex:0 0 300px">One</p><p style="flex:0 0 300px">Two</p></div>', 0, /no findings/],
  ['a fixed bar wider than the screen', '<p>x</p><div style="position:fixed;bottom:0;left:0;width:900px;text-align:right">Accept</div>', 1, /past the edge/],
  ['controls in separate wrappers', '<div style="display:flex"><div><input style="height:44px"></div><div><button style="height:32px">Go</button></div></div>', 1, /44px high next to 32px/],
  ['Tailwind spacing unit', '<p style="padding:13px">x</p><p style="padding:14px">y</p>', 1, /padding 13px/, '<style>:root{--space-4:initial;--spacing:.25rem}</style>'],
  ['an app shell is captured whole', '<main style="height:100vh;overflow:auto"><p style="height:3000px">Long</p></main>', 0, /375-3\.png/],
  ['a page whose script failed', '<div id="root"></div><script>throw new Error("boom")</script>', 1, /blank[^]*/],
  ['a page title out of line with the content', '<header style="padding:16px"><h1 style="font-size:16px">Team</h1></header><main style="padding:0 40px"><p>Text</p></main>', 1, /header starts at 16px and the content below it at 40px/],
  ['a table keeps its own cell padding', '<header style="padding:16px"><h1 style="font-size:16px">Team</h1></header><main style="padding:16px"><table><tr><td style="padding:16px">Text</td></tr></table></main>', 0, /no findings/],
  ['a site header without the page title may sit wider', '<header style="padding:16px">Brand</header><main style="padding:0 40px"><h1 style="font-size:16px">Title</h1></main>', 0, /no findings/, '<style>:root{--space-5:40px}</style>'],
  ['a painted header in a sidebar layout is still measured', '<div style="padding:0 16px"><header style="padding:16px;border-bottom:1px solid #000"><h1 style="font-size:16px">Team</h1></header><main style="padding:0 40px"><p>Text</p></main></div>', 1, /header starts at 32px and the content below it at 56px/],
  ['a floating header card level with the content', '<header style="margin:16px;padding:16px;border:1px solid #000"><h1 style="font-size:16px">Team</h1></header><main style="padding:16px"><p>Text</p></main>', 0, /no findings/],
  ['a logo marked up as the h1', '<header style="padding:16px"><h1 style="font-size:16px"><a href="/">Brand</a></h1></header><main style="padding:0 40px"><p>Text</p></main>', 0, /no findings/, '<style>:root{--space-5:40px}</style>'],
  ['a title centred with flexbox', '<header style="padding:16px;display:flex;justify-content:center"><h1 style="font-size:16px">Team</h1></header><main style="padding:16px"><p>Text</p></main>', 0, /no findings/],
  ['a rail beside the content', '<header style="padding:16px;border-bottom:1px solid #000"><h1 style="font-size:16px">Team</h1></header><div style="display:flex"><nav style="width:56px;height:400px;padding:16px 8px">A</nav><main style="padding:16px"><p>Text</p></main></div>', 0, /no findings/, '<style>:root{--space-1:8px}</style>'],
  ['plan prices are meant to be large', '<h1 style="font-size:16px">Plans</h1><p><b style="font-size:26px">$9</b>/month</p><p><b style="font-size:26px">$29</b>/month</p>', 0, /no findings/, '<style>:root{--text-3:26px}</style>'],
  ['one figure in two elements', '<h1 style="font-size:16px">Balance</h1><div style="font-size:40px">$1,204<small style="font-size:26px">.50</small></div>', 0, /no findings/, '<style>:root{--text-3:26px;--text-4:40px}</style>'],
  ['numbered steps', '<h1 style="font-size:16px">How</h1><div style="font-size:26px">01</div><div style="font-size:26px">02</div>', 0, /no findings/, '<style>:root{--text-3:26px}</style>'],
  ['a dot, hidden text and furigana are not small text', '<p><span style="font-size:8px">●</span><span style="font-size:0">Home</span><ruby>漢<rt>かん</rt></ruby></p>', 0, /no findings/, '<style>:root{--text-0:8px;--text-1:0px}</style>'],
  ['a chart squashed on one axis', '<svg viewBox="0 0 100 200" width="300" height="80" preserveAspectRatio="none"><text y="50" font-size="12">Jan</text></svg>', 1, /SVG text shows at 4\.8px/],
  ['tokens in a sheet it cannot read', '<p>x</p>', 0, /could not be read/, '<link rel="stylesheet" href="tokens.css"><style>:root{--space-4:initial}</style>'],
  ['several figures larger than the title', '<h1 style="font-size:16px">Sales</h1><div style="font-size:26px">$1,204</div><div style="font-size:26px">38%</div>', 1, /several figures \(up to 26px\) are larger than the page title \(16px\) ×2/, '<style>:root{--text-3:26px}</style>'],
  ['one figure may lead', '<h1 style="font-size:16px">Sales</h1><div style="font-size:26px">$1,204</div><div>38%</div>', 0, /no findings/, '<style>:root{--text-3:26px}</style>'],
  ['an SVG that shrinks its text', '<svg viewBox="0 0 1000 200" width="100%"><text y="50" font-size="12">Jan</text></svg>', 1, /SVG text shows at 4\.5px/],
  ['an SVG at its own size', '<svg viewBox="0 0 200 50" width="200" height="50"><text y="30" font-size="12">Jan</text></svg>', 0, /no findings/],
  ['a page without tokens says what was not checked', '<p>x</p>', 0, /Not checked: space, radius, text values.*\n\nNo findings in what was checked/, '<style>:root{--space-4:initial;--radius-2:initial;--text-2:initial}</style>'],
  ['alert() does not hang', '<p>x</p><script>alert(1)</script>', 0, /no findings/],
]

describe('check.mjs', { concurrency: 4 }, () => {
test('a page that follows its tokens is clean, and screenshots are written', async () => {
  const out = mkdtempSync(join(tmpdir(), 'ui-check-test-'))
  const { code, text } = await run(path('fixtures/good.html'), '--out', out)
  assert.equal(code, 0, text)
  for (const w of [375, 768, 1280]) assert.ok(existsSync(join(out, `${w}-1.png`)))
  rmSync(out, { recursive: true })
})

test('every kind of mistake is reported', async () => {
  const { code, text } = await run(path('fixtures/bad.html'), '--widths', '375')
  assert.equal(code, 1, text)
  assert.doesNotMatch(text, /375-2\.png/, 'a short page must not produce blank slices')
  for (const expected of [/scrolls sideways/, /past the edge.*\.wide/, /padding 13px/, /radius +7px/, /font-size 11px/, /under the 24px minimum.*18×18/, /left edges 2px/, /cut off.*\.clip/, /h2 \(32px\) is larger than an h1/, /18px high next to 30px/, /contrast.*needs 4.5:1.*\.pale/]) {
    assert.match(text, expected)
  }
})

test('explicit scales replace the page tokens', async () => {
  const { text } = await run(path('fixtures/bad.html'), '--widths', '1600', '--space', '2,13', '--radius', '7', '--text', '11,13.3,16,32')
  assert.doesNotMatch(text, /is not on the scale/)
})

test('bad input exits 2 with a reason', async () => {
  assert.equal((await run('not a url')).code, 2)
  assert.equal((await run(path('fixtures/good.html'), '--space', '4,x')).code, 2)
})

for (const [title, html, code, expected, head] of cases) {
  test(title, async () => {
    const r = await run(page(html, head), '--widths', '375')
    assert.equal(r.code, code, r.text)
    assert.match(r.text, expected)
  })
}

test('HTTP errors stop the run and redirects are mentioned', async () => {
  const server = createServer((req, res) => {
    if (req.url === '/app') return res.writeHead(302, { location: '/login' }).end()
    res.writeHead(req.url === '/login' ? 200 : 404, { 'content-type': 'text/html' }).end('<!doctype html><meta name="viewport" content="width=device-width"><p>Hi')
  })
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok))
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const [missing, moved] = await Promise.all([run(`${base}/nope`, '--widths', '375'), run(`${base}/app`, '--widths', '375')])
    assert.equal(missing.code, 2)
    assert.match(missing.text, /HTTP 404/)
    assert.match(moved.text, /redirected to .*\/login/)
  } finally {
    server.close()
  }
})

test('a killed run cleans up its browser profile', { skip: process.platform === 'win32' }, async () => {
  const temp = mkdtempSync(join(dir, 'tmp-'))
  const child = spawn(process.execPath, [path('../skills/mensura/scripts/check.mjs'), page('<p>x</p>'), '--wait', '15000'], { env: { ...process.env, TMPDIR: temp } })
  await new Promise((ok) => setTimeout(ok, 2500))
  assert.equal(readdirSync(temp).filter((f) => f.startsWith('ui-check-profile-')).length, 1)
  child.kill('SIGTERM')
  assert.equal(await new Promise((ok) => child.on('exit', ok)), 143)
  assert.deepEqual(readdirSync(temp).filter((f) => f.startsWith('ui-check-profile-')), [])
})
})
