<script setup lang="ts">
// 손님 화면의 머리줄 - 가게 이름과 테이블 번호 (이 예제의 손님은 3번 테이블)
defineProps<{ name: string }>()
</script>

<template>
  <header class="header">
    <h1>{{ name }}</h1>
    <span class="table">3번 테이블</span>
  </header>
</template>
