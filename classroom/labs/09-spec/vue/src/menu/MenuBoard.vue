<script setup lang="ts">
import { formatPrice, menus, type Menu } from '../shared/menus.ts'

const emit = defineEmits<{ add: [menu: Menu] }>()
</script>

<template>
  <h2 class="section-title">메뉴</h2>
  <article v-for="menu in menus" :key="menu.id" class="card">
    <img :src="menu.photo" alt="" />
    <div class="info">
      <p class="name">{{ menu.name }}</p>
      <p class="price">{{ formatPrice(menu.price) }}</p>
    </div>
    <button type="button" :aria-label="`${menu.name} 담기`" @click="emit('add', menu)">담기</button>
  </article>
</template>
