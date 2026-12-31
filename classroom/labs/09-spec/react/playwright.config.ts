import { defineConfig } from '@playwright/test'

// 화면 테스트의 설정 - 개발 서버를 켜고 휴대폰 폭의 Chromium에서 e2e/의 테스트를 실행한다
export default defineConfig({
  testDir: 'e2e',
  use: {
    baseURL: 'http://localhost:5207',
    viewport: { width: 390, height: 844 },
    screenshot: 'only-on-failure', // 실패한 순간의 화면을 test-results/에 남김
  },
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5207',
    reuseExistingServer: true, // 켜 둔 개발 서버가 있으면 그대로 씀
  },
})
