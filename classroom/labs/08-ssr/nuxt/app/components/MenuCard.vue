<script setup lang="ts">
import { formatPrice, type ApiMenu } from '~~/shared/api'

defineProps<{ menu: ApiMenu }>()
</script>

<template>
  <article class="card">
    <div class="info">
      <p class="name">{{ menu.name }}</p>
      <p class="price">{{ menu.soldOut ? '품절' : formatPrice(menu.price) }}</p>
    </div>
    <AddButton v-if="!menu.soldOut" />
  </article>
</template>
