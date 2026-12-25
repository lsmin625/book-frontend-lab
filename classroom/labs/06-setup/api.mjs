// 실습용 메뉴 API 서버(개발할 때 쓰는 것) - 고치지 않는다
// 실행: npm run api → http://localhost:3000
import { createServer } from 'node:http'

const PORT = 3000
const menus = [
  { id: 1, name: { ko: '떡볶이', en: 'Tteokbokki' }, price: 5000 },
  { id: 2, name: { ko: '김밥', en: 'Gimbap' }, price: 4000 },
  { id: 3, name: { ko: '어묵', en: 'Fish Cake Skewers' }, price: 3000 },
]

createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`)
  // 개발 서버(5173)의 화면만 읽을 수 있게 허용
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173')
  if (url.pathname === '/api/stores/101/menus') {
    console.log('GET', url.pathname + url.search, '→ 200')
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' })
    return res.end(JSON.stringify(menus))
  }
  res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify({ message: 'Not Found' }))
}).listen(PORT, () => console.log(`개발용 API 서버 http://localhost:${PORT}`))
