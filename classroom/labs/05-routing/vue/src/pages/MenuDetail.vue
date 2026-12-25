<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { formatPrice, getMenu, menuName } from '../api.ts'
import { useCartStore } from '../stores/cart.ts'

const route = useRoute()
const cart = useCartStore()
const menuId = computed(() => Number(route.params.menuId))
const { data: menu, isPending } = useQuery({ queryKey: ['menu', 101, menuId], queryFn: () => getMenu(menuId.value) })
</script>

<template>
  <p v-if="isPending" class="empty">메뉴를 불러오는 중…</p>
  <section v-else-if="menu" class="detail">
    <h2 class="name">{{ menuName(menu) }}</h2>
    <p class="price">{{ formatPrice(menu.price) }}</p>
    <p v-if="menu.soldOut" class="state">품절</p>
    <button v-else class="add" @click="cart.add(menu.id)">담기</button>
  </section>
  <p class="note"><RouterLink to="/stores/101/menu">메뉴판으로</RouterLink></p>
</template>

<style scoped>
.detail { padding: 1rem; border: 1px solid #d0d7de; border-radius: 0.75rem; }
.name { margin: 0; font-size: 1.25rem; }
.price { margin: 0.25rem 0 1rem; color: #1f6feb; }
.state { margin: 0; color: #57606a; font-weight: 700; }
.add { border-color: #1f6feb; background: #1f6feb; color: #fff; font-weight: 700; }
</style>
