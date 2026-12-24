<script setup lang="ts">
// 모든 화면에 공통인 값 - 화면은 제목만 적고 사이트 이름은 여기서 한 번 붙임
useHead({
  htmlAttrs: { lang: 'ko' },
  titleTemplate: (title) => (title ? `${title} · OnTables` : 'OnTables'),
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <!-- 레이아웃이 화면(NuxtPage)을 감쌈 - 화면이 고르지 않으면 layouts/default.vue -->
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
