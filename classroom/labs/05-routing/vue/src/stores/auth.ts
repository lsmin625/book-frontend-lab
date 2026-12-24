import { defineStore } from 'pinia'
import { postLogin, type Owner } from '../api.ts'

const KEY = 'ontable:auth'
type Saved = { owner: Owner; token: string }

export const useAuthStore = defineStore('auth', {
  state: () => {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? 'null') as Saved | null
    return { owner: saved?.owner ?? null, token: saved?.token ?? null }
  },
  getters: {
    isLoggedIn: (state) => state.owner !== null,
  },
  actions: {
    async login(id: string, password: string) {
      const result = await postLogin(id, password)
      if (!result) return false
      this.owner = result.owner
      this.token = result.token
      sessionStorage.setItem(KEY, JSON.stringify(result))
      return true
    },
    logout() {
      this.owner = null
      this.token = null
      sessionStorage.removeItem(KEY)
    },
  },
})
