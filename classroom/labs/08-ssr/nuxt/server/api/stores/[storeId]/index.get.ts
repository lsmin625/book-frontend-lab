import { API, type ApiStore } from '~~/shared/api'

// 서버 코드 - 가게 정보(이름 · 설명)를 OnTables API에서 받아 돌려줌
export default defineEventHandler(async (event) => {
  const storeId = getRouterParam(event, 'storeId')

  try {
    return await $fetch<ApiStore>(`${API}/api/stores/${storeId}`)
  } catch (error: any) {
    throw createError({ statusCode: error.statusCode ?? 502, statusMessage: error.data?.code ?? 'API Error' })
  }
})
