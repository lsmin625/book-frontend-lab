<script setup lang="ts">
const { count, clear } = useCart()

useSeoMeta({ title: '장바구니' })
</script>

<template>
  <section>
    <h2 class="section-title">장바구니</h2>
    <p v-if="count === 0">장바구니가 비었습니다</p>
    <p v-else>담은 메뉴 {{ count }}개 <button class="order" @click="clear">주문하기</button></p>
  </section>
</template>
