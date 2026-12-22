import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({ quantities: {} as Record<number, number> }),
  getters: {
    count: (state) => Object.values(state.quantities).reduce((sum, quantity) => sum + quantity, 0),
  },
  actions: {
    add(menuId: number) {
      this.quantities[menuId] = (this.quantities[menuId] ?? 0) + 1
    },
  },
})
