'use client';

import { useCart } from "@/components/CartProvider";

// 손님 화면의 하단 바 - 담은 개수와 화면 사이의 링크
export default function CartBar({ base }: { base: string }) {
  const { count } = useCart();

  return (
    <div className="cart-bar">
      <span>장바구니 {count}개</span>
      <nav>
        <a href={`${base}/menu`}>메뉴판</a>
        <a href={`${base}/cart`}>장바구니</a>
      </nav>
    </div>
  );
}
