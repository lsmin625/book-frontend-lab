<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
import CartBar from './components/CartBar.vue'
import MenuCard from './components/MenuCard.vue'
import { menus } from './menus.ts'
</script>

<template>
  <AppHeader />
  <MenuCard v-for="menu in menus" :key="menu.id" :menu="menu" />
  <CartBar :count="0" :total="0" />
</template>
