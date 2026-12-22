#!/usr/bin/env node
// 실습 환경 점검 스크립트 — 외부 패키지 없이 Node.js만으로 동작한다.
// 사용법: node classroom/check-env.mjs

import { execSync } from 'node:child_process'
import { createServer } from 'node:net'
import { platform, release, totalmem } from 'node:os'

const results = []
const add = (status, name, detail) => results.push({ status, name, detail })
const OK = '✅', WARN = '⚠️ ', FAIL = '❌'

function run(cmd) {
  try {
    return execSync(cmd, { stdio: ['ignore', 'pipe', 'ignore'], timeout: 10000 }).toString().trim()
  } catch {
    return null
  }
}

function firstLine(s) {
  return s ? s.split('\n')[0] : s
}

// 1. 운영체제
const os = platform()
const isWSL = os === 'linux' && /microsoft/i.test(release())
const osName = { darwin: 'macOS', win32: 'Windows', linux: isWSL ? 'Linux (WSL)' : 'Linux' }[os] ?? os
add(OK, '운영체제', osName)
if (isWSL && process.cwd().startsWith('/mnt/')) {
  add(WARN, '작업 폴더', 'Windows 디스크(/mnt/...)에서 실행 중 — WSL 홈(~/)으로 옮기면 훨씬 빠르다')
}

const memGB = Math.round(totalmem() / 1024 ** 3)
add(memGB >= 16 ? OK : memGB >= 8 ? WARN : FAIL, '메모리', `${memGB}GB (권장 16GB 이상)`)

// 2. Node.js / npm
const major = Number(process.versions.node.split('.')[0])
add(major >= 24 ? OK : major >= 22 ? WARN : FAIL, 'Node.js', `v${process.versions.node} (권장 24 LTS)`)

const npmV = run('npm -v')
add(npmV ? OK : FAIL, 'npm', npmV ?? '설치되지 않음')

// 3. Git
const gitV = run('git --version')
add(gitV ? OK : FAIL, 'Git', gitV ?? '설치되지 않음')
if (gitV) {
  const name = run('git config --global user.name')
  const email = run('git config --global user.email')
  add(name && email ? OK : WARN, 'Git 사용자 설정', name && email ? `${name} <${email}>` : 'user.name / user.email 미설정')
}

// 4. 에디터
const codeV = firstLine(run('code --version'))
add(codeV ? OK : WARN, 'VS Code (code 명령)', codeV ?? '명령을 찾을 수 없음 — VS Code에서 "Shell Command: Install code command" 실행')
if (codeV) {
  const liveServer = (run('code --list-extensions') ?? '').toLowerCase().includes('ritwickdey.liveserver')
  add(liveServer ? OK : WARN, 'VS Code 확장: Live Server', liveServer ? '설치됨' : '설치되지 않음 — 확장 탭에서 "Live Server" 설치 (오리엔테이션 0-4)')
}

// 5. AI Agent (하나 이상)
const agents = [
  ['Claude Code', firstLine(run('claude --version'))],
  ['Codex', firstLine(run('codex --version'))],
  ['Kiro CLI', firstLine(run('kiro-cli --version'))],
]

const found = agents.filter(([, v]) => v)
for (const [name, v] of found) add(OK, `AI Agent: ${name}`, v)
if (found.length === 0) add(FAIL, 'AI Agent', 'Claude Code / Codex / Kiro CLI 중 하나도 찾지 못함')

// 6. 네트워크
const hosts = [
  ['npm registry', 'https://registry.npmjs.org/'],
  ['GitHub', 'https://github.com/'],
  ['Anthropic (Claude Code)', 'https://api.anthropic.com/'],
  ['OpenAI (Codex)', 'https://api.openai.com/'],
  ['Kiro', 'https://kiro.dev/'],
]
async function reach(url) {
  try {
    await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(5000) })
    return true // 응답 코드와 관계없이 연결되면 통과
  } catch {
    return false
  }
}
const net = await Promise.all(hosts.map(async ([name, url]) => [name, url, await reach(url)]))
for (const [name, url, ok] of net) {
  const required = name === 'npm registry' || name === 'GitHub'
  add(ok ? OK : required ? FAIL : WARN, `네트워크: ${name}`, ok ? '접속 가능' : `${url} 접속 실패 — Wi-Fi·VPN·프록시 확인 (SETUP.md 4장)`)
}

// 7. 개발 서버 포트
function portFree(port) {
  return new Promise((resolve) => {
    const srv = createServer()
      .once('error', () => resolve(false))
      .once('listening', () => srv.close(() => resolve(true)))
      .listen(port, '127.0.0.1')
  })
}
for (const port of [5173, 3000, 5500]) {
  const free = await portFree(port)
  add(free ? OK : WARN, `포트 ${port}`, free ? '사용 가능' : '다른 프로그램이 사용 중')
}

// 출력
console.log('\n실습 환경 점검 결과\n' + '─'.repeat(60))
for (const { status, name, detail } of results) console.log(`${status} ${name.padEnd(26)} ${detail}`)
const fails = results.filter((r) => r.status === FAIL).length
const warns = results.filter((r) => r.status === WARN).length
console.log('─'.repeat(60))
console.log(fails ? `❌ ${fails}개 항목을 강의 전에 해결해야 한다. classroom/SETUP.md 6장 참고.` : '✅ 실습 준비 완료' + (warns ? ` (⚠️  ${warns}개 권장 사항 확인)` : ''))
process.exitCode = fails ? 1 : 0
