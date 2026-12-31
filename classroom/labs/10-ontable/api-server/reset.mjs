// 데이터를 지워 처음 상태로 되돌린다 - 서버를 멈춘 뒤 실행
import { rmSync } from 'node:fs'
import { DB_FILE } from './db.mjs'

for (const suffix of ['', '-wal', '-shm']) rmSync(DB_FILE + suffix, { force: true })
console.log('데이터를 지웠습니다. npm start로 다시 시작하면 시험용 가게 셋이 만들어집니다.')
