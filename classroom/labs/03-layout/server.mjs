// 실습 03-layout 서버 - Node 내장 모듈만 사용 (npm install 불필요)
// 실행: node server.mjs → http://localhost:3000
// 화면 파일(public/)을 그대로 내주고, 메뉴 등록 폼이 보낸 값을 받아 보여 줌 - 이 파일은 고치지 않음
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'

const PORT = 3000
const root = join(import.meta.dirname, 'public')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.png': 'image/png',
}
const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

// 메뉴 등록: POST /admin/stores/102/menus - 폼이 보낸 값(name · price · description)을 받아 그대로 보여 줌
function received(fields) {
  const rows = fields.map(([k, v]) => `<tr><td><code>${esc(k)}</code></td><td>${esc(v) || '<i>(빈 값)</i>'}</td></tr>`).join('')
  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>서버가 받은 값</title></head><body style="font-family:system-ui,sans-serif;padding:1rem">
<h1>서버가 받은 값</h1>
<p><code>POST /admin/stores/102/menus</code> → <b>201 받음</b></p>
<table border="1" cellpadding="8" style="border-collapse:collapse"><thead><tr><th>이름(name)</th><th>값</th></tr></thead><tbody>${rows || '<tr><td colspan="2">받은 값이 없음</td></tr>'}</tbody></table>
<p><a href="/admin.html">메뉴 등록으로 돌아가기</a></p></body></html>`
}

createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)
  console.log(req.method, url.pathname)

  if (url.pathname === '/admin/stores/102/menus' && req.method === 'POST') {
    let body = ''
    for await (const chunk of req) body += chunk
    res.writeHead(201, { 'Content-Type': types['.html'] })
    return res.end(received([...new URLSearchParams(body)]))
  }

  const path = url.pathname === '/' ? '/index.html' : url.pathname
  const file = normalize(join(root, path))
  if (!file.startsWith(root)) { res.writeHead(403); return res.end() }
  try {
    const body = await readFile(file)
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' })
    res.end(body)
  } catch {
    res.writeHead(404, { 'Content-Type': types['.html'] })
    res.end('<h1>404 Not Found</h1>')
  }
}).listen(PORT, () => console.log(`http://localhost:${PORT}`))
