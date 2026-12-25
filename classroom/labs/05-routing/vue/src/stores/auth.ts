import { defineStore } from 'pinia'
import { getMe, postLogin, postLogout, type Owner } from '../api.ts'

export const useAuthStore = defineStore('auth', {
  state: () => ({ owner: null as Owner | null }),
  getters: {
    isLoggedIn: (state) => state.owner !== null,
  },
  actions: {
    // 새로 고치면 메모리가 비므로 앱이 시작할 때 서버의 세션으로 다시 채운다
    async restore() {
      this.owner = await getMe().catch(() => null)
    },
    async login(id: string, password: string) {
      this.owner = await postLogin(id, password)
      return this.owner !== null
    },
    async logout() {
      await postLogout()
      this.owner = null
    },
  },
})
