'use client';

import { useCart } from "@/components/CartProvider";

export default function CartView() {
  const { count, clear } = useCart();

  return (
    <section>
      <h2 className="section-title">장바구니</h2>
      {count === 0 ? (
        <p>장바구니가 비었습니다</p>
      ) : (
        <p>
          담은 메뉴 {count}개{" "}
          <button className="order" onClick={clear}>
            주문하기
          </button>
        </p>
      )}
    </section>
  );
}
