import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { postLogin, type Owner } from '../api.ts'

type AuthState = {
  owner: Owner | null
  token: string | null
  login: (id: string, password: string) => Promise<boolean>
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      owner: null,
      token: null,
      login: async (id, password) => {
        const result = await postLogin(id, password)
        if (!result) return false
        set({ owner: result.owner, token: result.token })
        return true
      },
      logout: () => set({ owner: null, token: null }),
    }),
    { name: 'ontable:auth', storage: createJSONStorage(() => sessionStorage) },
  ),
)
