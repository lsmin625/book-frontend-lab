// 장바구니에 담은 개수 - 여러 컴포넌트가 함께 쓰도록 컴포넌트 밖에 둔 상태 (브라우저의 메모리에 있음)
export function useCart() {
  const count = useState('cart-count', () => 0)

  function add() {
    count.value++
  }
  function clear() {
    count.value = 0
  }

  return { count, add, clear }
}
