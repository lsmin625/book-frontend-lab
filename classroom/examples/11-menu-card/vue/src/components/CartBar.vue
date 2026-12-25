<script setup lang="ts">
import { formatPrice } from '../menus.ts'

defineProps<{ count: number; total: number }>()
</script>

<template>
  <p class="cart-bar">장바구니 {{ count }}개 · 합계 {{ formatPrice(total) }}</p>
</template>
