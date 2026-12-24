<script setup lang="ts">
// 손님이 메뉴판을 연 시각
const now = new Date()
const openedAt = now.toLocaleTimeString('ko-KR') + '.' + String(now.getMilliseconds()).padStart(3, '0')
</script>

<template>
  <p class="note">메뉴판을 연 시각 {{ openedAt }}</p>
</template>
