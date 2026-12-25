<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { RouterLink } from 'vue-router'
import { formatPrice, getMenus, menuName } from '../api.ts'

const { data: menus, isPending, isError } = useQuery({ queryKey: ['menus', 101], queryFn: getMenus })
</script>

<template>
  <p v-if="isPending" class="empty">메뉴를 불러오는 중…</p>
  <p v-else-if="isError" class="empty">메뉴를 불러오지 못했습니다</p>
  <RouterLink v-for="menu in menus" v-else :key="menu.id" class="card" :to="`/stores/101/menu/${menu.id}`">
    <span class="name">{{ menuName(menu) }}</span>
    <span class="price">{{ formatPrice(menu.price) }}</span>
    <span v-if="menu.soldOut" class="state">품절</span>
  </RouterLink>
</template>

<style scoped>
.card { display: flex; gap: 1rem; align-items: center; margin-bottom: 0.75rem; padding: 0.75rem; border: 1px solid #d0d7de; border-radius: 0.75rem; text-decoration: none; }
.card:hover { border-color: #1f6feb; }
.name { flex: 1; font-size: 1.1rem; font-weight: 700; }
.price { color: #1f6feb; }
.state { color: #57606a; font-weight: 700; }
</style>
