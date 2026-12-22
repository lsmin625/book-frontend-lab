<script setup lang="ts">
import { ref, watch } from 'vue'
import { addToCart, changeQuantity, type CartItem } from './cart/cart.ts'
import CartPanel from './cart/CartPanel.vue'
import { loadCart, saveCart } from './cart/storage.ts'
import MenuBoard from './menu/MenuBoard.vue'
import { store, type Menu } from './shared/menus.ts'

const items = ref<CartItem[]>(loadCart())

watch(items, (next) => saveCart(next))

function add(menu: Menu) {
  items.value = addToCart(items.value, menu)
}

function change(name: string, delta: number) {
  items.value = changeQuantity(items.value, name, delta)
}
</script>

<template>
  <header class="header">
    <h1>{{ store.name }}</h1>
    <span class="table">3번 테이블</span>
  </header>
  <MenuBoard @add="add" />
  <CartPanel :items="items" @change="change" />
</template>
