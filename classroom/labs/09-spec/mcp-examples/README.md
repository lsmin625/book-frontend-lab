# 화면 확인용 MCP 서버 설정 예시

AI Agent가 개발 서버의 화면을 직접 열어 보게 하는 브라우저 자동화 MCP 서버 두 개를 **이 프로젝트에만** 연결하는 설정이다 (9-15 · 9-17 선택 단계). 이 폴더에 둔 채로는 아무 일도 하지 않는다 - 쓰려면 아래 자리로 복사한다.

| 파일 | 도구 | 프로젝트에서 놓는 자리 |
|---|---|---|
| `claude-code.mcp.json` | Claude Code | 프로젝트 폴더의 `.mcp.json` |
| `codex.config.toml` | Codex | 프로젝트 폴더의 `.codex/config.toml` |
| `kiro.mcp.json` | Kiro | 프로젝트 폴더의 `.kiro/settings/mcp.json` |

| 서버 | 하는 일 |
|---|---|
| `@playwright/mcp` | 브라우저를 열어 누르고 입력하고, 화면을 접근성 스냅샷(역할 · 이름의 목록)과 스크린샷으로 읽는다 |
| `chrome-devtools-mcp` | Chrome을 열어 DevTools의 Console · Network · 성능 기록을 읽는다 |

- `--isolated`: 매번 빈 브라우저 프로필로 띄우고 끝나면 지운다. 평소 로그인해 쓰는 브라우저에 연결하지 않기 위해서다 - 연결하는 옵션(`--extension` · `--autoConnect`)은 쓰지 않는다
- 개발 서버(`npm run dev`)는 미리 켜 두거나, AI Agent가 켜도 되는지 승인한다. 확인이 끝나면 끈다
- 처음 쓸 때 도구가 프로젝트 범위의 MCP 서버를 승인할지 묻는다. 서버는 `npx`가 처음 실행할 때 내려받는다
- 확인 기준일: 2026-12-15 - `@playwright/mcp` 0.0.87 · `chrome-devtools-mcp` 1.16.0 (`npm view`), 설정 파일의 자리는 각 도구의 공식 문서
