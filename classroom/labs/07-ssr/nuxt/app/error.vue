<script setup lang="ts">
import type { NuxtError } from '#app'

// 오류 화면 - 없는 주소(404)와 그 밖의 오류가 모두 이 파일로 옴
const props = defineProps<{ error: NuxtError }>()
</script>

<template>
  <header class="header">
    <h1>OnTables</h1>
  </header>
  <h2 class="section-title">{{ props.error.statusCode }}</h2>
  <p>{{ props.error.statusCode === 404 ? '가게를 찾을 수 없습니다' : '문제가 생겼습니다' }}</p>
</template>
