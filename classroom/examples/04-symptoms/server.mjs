// 4 ~ 6장 예제 서버 - Node 내장 모듈만 사용 (npm install 불필요)
// 실행: node server.mjs → http://localhost:3000
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'

const PORT = 3000
const root = join(import.meta.dirname, 'public')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
}

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, `http://localhost:${PORT}`)
  console.log(req.method, pathname)
  const file = normalize(join(root, pathname === '/' ? '/index.html' : pathname))
  try {
    if (!file.startsWith(root)) throw new Error('public 폴더 밖')
    const body = await readFile(file)
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' })
    res.end(body)
  } catch {
    res.writeHead(404, { 'Content-Type': types['.html'] })
    res.end('<h1>404 Not Found</h1>')
  }
}).listen(PORT, () => console.log(`http://localhost:${PORT}`))
