<script setup lang="ts">
import { computed } from 'vue'
import { formatPrice } from '../shared/menus.ts'
import { cartCount, cartTotal, type CartItem } from './cart.ts'

const props = defineProps<{ items: CartItem[] }>()
const emit = defineEmits<{ change: [name: string, delta: number] }>()

const count = computed(() => cartCount(props.items))
const total = computed(() => cartTotal(props.items))
</script>

<template>
  <h2 class="section-title">장바구니</h2>
  <p v-if="items.length === 0" class="empty">담은 메뉴가 없습니다</p>
  <ul v-else class="cart">
    <li v-for="item in items" :key="item.name">
      <span class="name">{{ item.name }}</span>
      <button type="button" :aria-label="`${item.name} 하나 빼기`" @click="emit('change', item.name, -1)">−</button>
      <output>{{ item.quantity }}</output>
      <button type="button" :aria-label="`${item.name} 하나 더`" @click="emit('change', item.name, 1)">+</button>
    </li>
  </ul>
  <p class="cart-bar">장바구니 {{ count }}개 · 합계 {{ formatPrice(total) }}</p>
</template>
