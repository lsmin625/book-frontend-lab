# 실습 환경 구성 가이드 (수강생용)

> **책의 독자는 이 문서 대신 책의 부록 A "실습 환경 준비"를 따른다.** 이 문서는 강의에서 쓰던 것이다.

> 작성 기준일: 2026-12-02. AI Agent 도구는 설치 방법이 자주 바뀌므로 각 도구의 공식 문서를 함께 확인한다.
> **수업 환경 문서** — 수강생이 강의 전에 사전 과제로 진행한다.

## 0. 일정

| 시점 | 할 일 |
|---|---|
| 강의 7일 전 | 이 문서를 받고 계정 준비·설치 시작 |
| 강의 1일 전까지 | `node classroom/check-env.mjs` 실행 결과 화면을 캡처해 강사에게 제출 |
| 강의 1일차 Part 0 | 점검 결과가 ❌인 항목만 현장에서 함께 해결 |

설치에 막히면 **혼자 오래 붙잡지 말고** 에러 메시지 전체를 복사해 강사에게 보낸다. (이것도 Part 9에서 배우는 "디버깅 지시법"의 연습이다.)

---

## 1. PC 요구 사항

| 항목 | 최소 | 권장 |
|---|---|---|
| OS | macOS 13+, Windows 11, Ubuntu 22.04+ | macOS 14+, Windows 11 + WSL2 |
| 메모리 | 8GB | 16GB 이상 |
| 디스크 여유 | 10GB | 20GB 이상 |
| 권한 | 프로그램 설치가 가능한 계정 | — |
| 네트워크 | 아래 4장의 도메인에 접속 가능 | — |

### Windows 사용자

- **WSL2(Ubuntu) 사용을 권장한다.** 세 AI Agent 모두 WSL에서 동작하고, 강의 화면(macOS)과 명령어가 같아 따라오기 쉽다. Codex는 공식 문서에서 Windows 네이티브를 실험 단계로 보고 WSL을 권장한다.
- WSL을 쓰면 **Node.js, Git, AI Agent를 모두 WSL 안에 설치**한다. Windows와 WSL에 섞어 설치하면 경로 문제가 생긴다.
- 프로젝트 폴더는 WSL 쪽(`~/projects`)에 둔다. `/mnt/c/...` 아래에서 작업하면 매우 느리다.
- VS Code는 Windows에 설치하고 **WSL 확장**으로 WSL 폴더를 연다.

```powershell
# PowerShell(관리자)에서 WSL 설치 후 재부팅
wsl --install -d Ubuntu
```

---

## 2. 계정 준비

| 계정 | 용도 | 필수 여부 |
|---|---|---|
| GitHub | 실습 저장소, 코드 관리 | 필수 |
| AI Agent 계정 (아래 중 **하나**) | 강의 전 과정 | 필수 |
| Vercel 또는 Netlify (GitHub 로그인) | 5일차 배포 실습 | 필수 (5일차 전까지) |

### AI Agent 선택 (하나만 준비하면 된다)

| 도구 | 형태 | 필요한 계정 | 참고 |
|---|---|---|---|
| **Claude Code** | 터미널(CLI) + VS Code 확장 | Claude 유료 구독(Pro/Max 등) 또는 Anthropic API 키 | [설치 문서](https://code.claude.com/docs/en/setup) |
| **Codex** | 터미널(CLI) + VS Code 확장 | ChatGPT 계정(요금제별 사용량 다름) 또는 OpenAI API 키 | [설치 문서](https://developers.openai.com/codex/quickstart) |
| **Kiro** | 터미널(CLI) | Kiro 로그인 (GitHub, Google, AWS Builder ID 등) | [설치 문서](https://kiro.dev/docs/getting-started/installation/) |

- 회사에서 지급한 계정·API 키를 쓸 때는 **사내 보안 정책상 사용 가능한지 먼저 확인**한다.
- 무료 요금제는 사용량 제한에 걸려 실습 중간에 멈출 수 있다. 5일 동안 하루 4~6시간 사용할 수 있는 요금제를 권장한다.
- 요금제와 지원 범위는 자주 바뀐다. 가입 전에 각 서비스의 현재 요금 페이지를 확인한다.

---

## 3. 설치

### 3-1. Git

| OS | 설치 |
|---|---|
| macOS | `xcode-select --install` (또는 `brew install git`) |
| Windows (WSL) | `sudo apt update && sudo apt install -y git` |
| Ubuntu | `sudo apt install -y git` |

```bash
git config --global user.name "홍길동"
git config --global user.email "you@example.com"
```

### 3-2. Node.js 24 LTS

버전 관리 도구 **nvm**으로 설치한다 (여러 버전을 오가기 쉽고, 권한 문제가 적다).

```bash
# macOS / Linux / WSL
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash
# 터미널을 새로 연 뒤
nvm install 24
nvm alias default 24
node -v   # v24.x.x
npm -v
```

> ⚠️ Ubuntu/WSL에서 `apt install nodejs`로 설치하면 오래된 버전이 설치된다. 반드시 nvm을 쓴다.
> nvm 최신 버전은 https://github.com/nvm-sh/nvm 에서 확인한다.

### 3-3. VS Code와 확장

[VS Code](https://code.visualstudio.com/) 설치 후 아래 확장을 설치한다.

| 확장 | 용도 |
|---|---|
| Vue - Official (`Vue.volar`) | Vue SFC 문법·타입 지원 |
| ESLint (`dbaeumer.vscode-eslint`) | 코드 규칙 검사 |
| Prettier (`esbenp.prettier-vscode`) | 코드 정렬 |
| Live Server (`ritwickdey.LiveServer`) | HTML 파일을 브라우저로 열고 저장 시 자동 새로고침 (오리엔테이션 0-3에서 설치 확인) |
| WSL (`ms-vscode-remote.remote-wsl`) | Windows + WSL 사용자만 |
| (선택) Claude Code / Codex 확장 | 해당 Agent 사용자 |

과정의 IDE는 **VS Code**로 통일한다. Agent는 VS Code 터미널에서 실행하며, Kiro 사용자도 Kiro CLI를 VS Code 터미널에서 쓴다.

### 3-4. 브라우저와 개발자 도구 확장

- **Chrome** (또는 Edge) 최신 버전
- [Vue.js devtools](https://chromewebstore.google.com/search/vue%20devtools) 확장
- [React Developer Tools](https://chromewebstore.google.com/search/react%20developer%20tools) 확장

### 3-5. AI Agent 설치 (선택한 하나)

#### Claude Code

```bash
# macOS / Linux / WSL
curl -fsSL https://claude.ai/install.sh | bash
# Windows PowerShell (WSL을 쓰지 않는 경우)
irm https://claude.ai/install.ps1 | iex

claude --version
claude          # 처음 실행 시 브라우저로 로그인
```

#### Codex

```bash
npm install -g @openai/codex
codex --version
codex           # 처음 실행 시 ChatGPT 계정으로 로그인 (또는 API 키)
```

#### Kiro

과정에서는 Kiro CLI를 VS Code 터미널에서 쓴다.

```bash
# macOS / Linux / WSL
curl -fsSL https://cli.kiro.dev/install | bash
# Windows PowerShell
irm 'https://cli.kiro.dev/install.ps1' | iex

kiro-cli --version
kiro-cli        # 처음 실행 시 브라우저로 로그인
```

#### 설치 확인

`--version` 출력과 첫 실행 시 로그인까지 마치면 된다. 첫 지시는 강의 첫날 실습(00-introduction)에서 실습 저장소의 `classroom/labs/00-introduction/` 폴더에서 함께 해 본다.

> 모든 실습은 실습 폴더(`classroom/labs/<번호 두 자리>-<실습명>/`, 예: `classroom/labs/00-introduction`)로 이동한 뒤 그 폴더에서 Agent를 실행한다. VS Code는 실습 저장소 루트(`frontend-lab`)에 연다.

---

## 4. 네트워크

**개인 노트북**으로 수강한다. 강의장 Wi-Fi에서 아래 도메인에 접속할 수 있어야 한다. 집에서 미리 `check-env.mjs`로 확인해 두면 강의장에서는 Wi-Fi 연결만 확인하면 된다.

| 용도 | 도메인 |
|---|---|
| npm 패키지 | `registry.npmjs.org` |
| GitHub | `github.com`, `*.githubusercontent.com` |
| Claude Code | `claude.ai`, `*.anthropic.com` |
| Codex | `chatgpt.com`, `*.openai.com` |
| Kiro | `kiro.dev`, `*.kiro.dev`, `*.amazonaws.com` |
| 배포 | `vercel.com` 또는 `netlify.com` |

회사 VPN이나 보안 프로그램이 깔린 노트북이라면 강의 중에는 끄거나, 꺼지지 않으면 아래처럼 프록시를 설정한다.

```bash
npm config set proxy http://프록시주소:포트
npm config set https-proxy http://프록시주소:포트
export HTTPS_PROXY=http://프록시주소:포트   # AI Agent CLI용
```

---

## 5. 환경 점검

**수강생용 실습 저장소**(`https://github.com/lsmin625/book-frontend-lab`)를 받은 뒤 점검 스크립트를 실행한다.

```bash
git clone https://github.com/lsmin625/book-frontend-lab.git frontend-lab
cd frontend-lab
git remote remove origin      # 강사 저장소와의 연결 해제
git remote -v                 # 아무것도 출력되지 않으면 성공
node classroom/check-env.mjs
```

- `origin`은 `git clone`이 자동으로 붙이는 원본 저장소 이름이다. 연결을 지워 두면 실수로 강사 저장소에 push를 시도하거나, 강사 저장소 갱신과 내 작업이 섞이지 않는다.
- 실습 기록을 내 GitHub에 보관하려면 빈 저장소를 만든 뒤 연결한다 (선택).

  ```bash
  git remote add origin <내 GitHub 저장소 주소>
  git push -u origin main
  ```

| 결과 | 의미 |
|---|---|
| ✅ | 준비 완료 |
| ⚠️ | 동작은 하지만 권장 사항과 다름 (예: Node 22) |
| ❌ | 강의 전에 반드시 해결 |

**AI Agent는 셋 중 하나만 ✅이면 된다.** Live Server 확장은 ⚠️로 나오면 00-introduction 전에 설치한다.

---

## 6. 자주 생기는 문제

| 증상 | 원인과 해결 |
|---|---|
| `command not found: node` / `nvm` | 설치 후 터미널을 새로 열지 않음 → 터미널 재시작 |
| `npm install -g` 에서 `EACCES` 권한 오류 | 시스템 Node를 사용 중 → nvm으로 설치한 Node 사용 (`sudo` 금지) |
| `claude` / `codex` 설치 후 명령을 찾을 수 없음 | PATH 미반영 → 터미널 재시작, 안 되면 `echo $PATH` 결과를 강사에게 전달 |
| Windows에서 `curl ... \| bash` 실패 | PowerShell에서 Linux 명령 실행 → WSL 터미널에서 실행하거나 PowerShell용 명령 사용 |
| 로그인 창이 열리지 않음 (WSL, 원격 PC) | 터미널에 표시되는 URL을 브라우저에 직접 붙여넣기 |
| `npm install` 이 매우 느리거나 멈춤 | 네트워크 차단·VPN·프록시 → 4장 확인 |
| `localhost:5173` 접속 안 됨 | 개발 서버가 꺼져 있거나 포트 사용 중 → 터미널 로그 확인 |
| 실습 주소에 다른 화면이 뜨거나 포트 사용 중 오류 | 앞에서 켠 실습 서버가 같은 포트로 남아 있음 → 그 터미널에서 `Ctrl + C`로 끈 뒤 다시 실행 (Part 7의 `08-ssr`은 3000 · 3001 · 4000번 포트 사용) |
| WSL에서 작업이 매우 느림 | `/mnt/c/` 아래에서 작업 → WSL 홈(`~/`)으로 이동 |
