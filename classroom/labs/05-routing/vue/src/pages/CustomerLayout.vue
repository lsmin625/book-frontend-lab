<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { useCartStore } from '../stores/cart.ts'

const cart = useCartStore()
</script>

<template>
  <header class="header">
    <h1><RouterLink to="/stores/101/menu">골목분식</RouterLink></h1>
    <span class="cart">장바구니 {{ cart.count }}</span>
  </header>
  <RouterView />
  <p class="note"><RouterLink to="/admin/login">사장님 로그인</RouterLink></p>
</template>

<style scoped>
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; padding-bottom: 0.75rem; border-bottom: 2px solid #d0d7de; }
.header a { text-decoration: none; }
.cart { padding: 0.25rem 0.75rem; border-radius: 999px; background: #1f6feb; color: #fff; font-weight: 700; }
</style>
