// 실습용 배포 서버 흉내(사장님 가게의 주소) - 고치지 않는다
// 실행: npm run build → npm run serve → http://localhost:4000
// 빌드 결과물(dist)과 메뉴 API를 같은 주소에서 내준다. 여기에는 3000번의 개발용 API 서버가 없다
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'

const PORT = 4000
const root = join(import.meta.dirname, 'dist')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
}
const menus = [
  { id: 1, name: { ko: '떡볶이', en: 'Tteokbokki' }, price: 5000 },
  { id: 2, name: { ko: '김밥', en: 'Gimbap' }, price: 4000 },
  { id: 3, name: { ko: '어묵', en: 'Fish Cake Skewers' }, price: 3000 },
]

createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`)
  if (url.pathname === '/api/stores/101/menus') {
    console.log('GET', url.pathname + url.search, '→ 200')
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' })
    return res.end(JSON.stringify(menus))
  }
  const path = normalize(url.pathname === '/' ? '/index.html' : url.pathname)
  try {
    const body = await readFile(join(root, path))
    res.writeHead(200, { 'Content-Type': types[extname(path)] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' })
    res.end(body)
  } catch {
    res.writeHead(404, { 'Content-Type': types['.html'] })
    res.end('<h1>404 Not Found</h1>')
  }
}).listen(PORT, () => console.log(`배포 서버 http://localhost:${PORT} (dist와 메뉴 API)`))
