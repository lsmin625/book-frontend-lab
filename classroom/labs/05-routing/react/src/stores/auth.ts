import { create } from 'zustand'
import { getMe, postLogin, postLogout, type Owner } from '../api.ts'

type AuthState = {
  owner: Owner | null
  restore: () => Promise<void>
  login: (id: string, password: string) => Promise<boolean>
  logout: () => Promise<void>
}

export const useAuthStore = create<AuthState>()((set) => ({
  owner: null,
  // 새로 고치면 메모리가 비므로 앱이 시작할 때 서버의 세션으로 다시 채운다
  restore: async () => set({ owner: await getMe().catch(() => null) }),
  login: async (id, password) => {
    const owner = await postLogin(id, password)
    set({ owner })
    return owner !== null
  },
  logout: async () => {
    await postLogout()
    set({ owner: null })
  },
}))

// 라우터가 첫 화면을 정하기 전에 로그인한 사람을 안다
await useAuthStore.getState().restore()
