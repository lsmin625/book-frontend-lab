<script setup lang="ts">
const { add } = useCart()
</script>

<template>
  <button class="add" @click="add">담기</button>
</template>
