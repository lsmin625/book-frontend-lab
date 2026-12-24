<script setup lang="ts">
import type { ApiStore } from '~~/shared/api'

// 손님 화면이 함께 쓰는 틀 - 머리줄과 하단 바
const route = useRoute()
const storeId = route.params.storeId as string
const { data: store } = await useFetch<ApiStore>(`/api/stores/${storeId}`)
</script>

<template>
  <StoreHeader :name="store?.name ?? 'OnTables'" />
  <main>
    <slot />
  </main>
  <CartBar :base="`/stores/${storeId}`" />
</template>
