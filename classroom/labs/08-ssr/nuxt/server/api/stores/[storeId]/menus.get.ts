import { API, type ApiMenu } from '~~/shared/api'

// 서버 코드 - 가게의 메뉴를 OnTables API에서 받아 돌려줌 (브라우저에게는 같은 출처라 CORS에 걸리지 않음)
export default defineEventHandler(async (event) => {
  const storeId = getRouterParam(event, 'storeId')

  try {
    return await $fetch<ApiMenu[]>(`${API}/api/stores/${storeId}/menus`)
  } catch (error: any) {
    throw createError({ statusCode: error.statusCode ?? 502, statusMessage: error.data?.code ?? 'API Error' })
  }
})
