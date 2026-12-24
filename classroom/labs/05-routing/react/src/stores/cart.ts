import { create } from 'zustand'

type CartState = {
  quantities: Record<number, number>
  add: (menuId: number) => void
}

export const useCartStore = create<CartState>()((set) => ({
  quantities: {},
  add: (menuId) => set((state) => ({ quantities: { ...state.quantities, [menuId]: (state.quantities[menuId] ?? 0) + 1 } })),
}))

export const selectCount = (state: CartState) =>
  Object.values(state.quantities).reduce((sum, quantity) => sum + quantity, 0)
