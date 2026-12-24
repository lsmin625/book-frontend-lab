<script setup lang="ts">
// 손님 화면의 하단 바 - 담은 개수와 화면 사이의 링크
defineProps<{ base: string }>()

const { count } = useCart()
</script>

<template>
  <div class="cart-bar">
    <span>장바구니 {{ count }}개</span>
    <nav>
      <a :href="`${base}/menu`">메뉴판</a>
      <a :href="`${base}/cart`">장바구니</a>
    </nav>
  </div>
</template>
