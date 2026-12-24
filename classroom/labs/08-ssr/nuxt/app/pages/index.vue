<script setup lang="ts">
// 가게 목록에는 손님 화면의 틀을 쓰지 않음
definePageMeta({ layout: false })
</script>

<template>
  <header class="header">
    <h1>OnTables</h1>
  </header>
  <h2 class="section-title">가게</h2>
  <ul class="toc">
    <li><a href="/stores/101/menu">골목분식 메뉴판</a> - /stores/101/menu</li>
    <li><a href="/stores/102/menu">할매국밥 메뉴판</a> - /stores/102/menu</li>
  </ul>
</template>
