'use client';

import { useCart } from "@/components/CartProvider";

export default function AddButton() {
  const { add } = useCart();

  return (
    <button className="add" onClick={add}>
      담기
    </button>
  );
}
