<script setup lang="ts">
import type { ApiMenu } from '~~/shared/api'

const route = useRoute()
const storeId = route.params.storeId as string

const menus = ref<ApiMenu[]>([])

onMounted(async () => {
  menus.value = await $fetch<ApiMenu[]>(`/api/stores/${storeId}/menus`)
})

useSeoMeta({
  title: '골목분식 메뉴판',
  description: '골목 어귀의 분식집 - 테이블에서 바로 주문',
  ogTitle: '골목분식 메뉴판',
  ogDescription: '골목 어귀의 분식집 - 테이블에서 바로 주문',
})
</script>

<template>
  <section>
    <h2 class="section-title">메뉴</h2>
    <MenuCard v-for="menu in menus" :key="menu.id" :menu="menu" />
    <OpenedAt />
  </section>
</template>
