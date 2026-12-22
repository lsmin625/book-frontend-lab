'use client';

import { createContext, useContext, useState } from "react";

// 장바구니에 담은 개수 - 여러 컴포넌트가 함께 쓰도록 틀(레이아웃)에 둔 상태 (브라우저의 메모리에 있음)
const CartContext = createContext({ count: 0, add: () => {}, clear: () => {} });

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0);

  const add = () => setCount((n) => n + 1);
  const clear = () => setCount(0);

  return <CartContext value={{ count, add, clear }}>{children}</CartContext>;
}

export function useCart() {
  return useContext(CartContext);
}
