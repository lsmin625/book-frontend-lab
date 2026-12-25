<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { useRouter } from 'vue-router'
import { formatPrice, getMenus, menuName } from '../api.ts'
import { useAuthStore } from '../stores/auth.ts'

const router = useRouter()
const auth = useAuthStore()
const { data: menus } = useQuery({ queryKey: ['menus', 101], queryFn: getMenus })

async function leave() {
  await auth.logout()
  router.replace('/admin/login')
}
</script>

<template>
  <header class="header">
    <h1>{{ auth.owner?.name }} 메뉴 관리</h1>
    <button @click="leave">로그아웃</button>
  </header>
  <div v-for="menu in menus" :key="menu.id" class="row">
    <span class="name">{{ menuName(menu) }}</span>
    <span>{{ formatPrice(menu.price) }}</span>
    <span class="state" :class="{ on: !menu.soldOut }">{{ menu.soldOut ? '품절' : '판매 중' }}</span>
  </div>
</template>

<style scoped>
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; padding-bottom: 0.75rem; border-bottom: 2px solid #d0d7de; }
.row { display: flex; gap: 1rem; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #d0d7de; }
.name { flex: 1; font-weight: 700; }
.state { color: #57606a; }
.state.on { color: #1f6feb; font-weight: 700; }
</style>
