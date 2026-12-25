<script setup lang="ts">
import { computed, ref } from 'vue'
import { formatPrice, type Menu } from '../menus.ts'

const props = defineProps<{ menu: Menu }>()
const quantity = ref(0)
const subtotal = computed(() => props.menu.price * quantity.value)

function increase() {
  quantity.value++
}
function decrease() {
  if (quantity.value > 0) quantity.value--
}
</script>

<template>
  <section class="card">
    <b class="name">{{ menu.name.ko }}<small>{{ formatPrice(menu.price) }}</small></b>
    <button :aria-label="`${menu.name.ko} 빼기`" @click="decrease">−</button>
    <output>{{ quantity }}</output>
    <button :aria-label="`${menu.name.ko} 더하기`" @click="increase">+</button>
    <span class="subtotal">소계 {{ formatPrice(subtotal) }}</span>
  </section>
</template>
