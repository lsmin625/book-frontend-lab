import { expect, test } from '@playwright/test'

// 손님이 보는 이름으로 버튼을 찾고, 화면에 보이는 결과로 확인한다
test('떡볶이를 두 번 담으면 수량이 2가 된다', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: '떡볶이 담기' }).click()
  await page.getByRole('button', { name: '떡볶이 담기' }).click()
  await expect(page.getByText('장바구니 2개 · 합계 ₩10,000')).toBeVisible()
})
