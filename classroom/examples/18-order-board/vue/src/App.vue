<script setup lang="ts">
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { ref } from 'vue'
import { columns, getOrders, patchOrder } from './api.ts'

const queryClient = useQueryClient()
const notice = ref('')
const { data: orders } = useQuery({ queryKey: ['orders', 101], queryFn: getOrders })
const { mutate, isPending, variables } = useMutation({
  mutationFn: patchOrder,
  onMutate: () => {
    notice.value = ''
  },
  onError: (error, { id }) => {
    notice.value = `${id}번: ${error.message}`
  },
  onSettled: () => queryClient.invalidateQueries({ queryKey: ['orders', 101] }),
})
const isChanging = (id: number) => isPending.value && variables.value?.id === id
</script>

<template>
  <h1>골목분식 · 주문 보드</h1>
  <p v-if="notice" class="notice" role="status">⚠ {{ notice }}</p>
  <main class="board">
    <section v-for="column in columns" :key="column.status" class="column">
      <h2>{{ column.title }}</h2>
      <article v-for="order in orders?.filter((item) => item.status === column.status)" :key="order.id" class="card">
        <b>{{ order.id }}번</b> {{ order.table }}번 테이블
        <p v-for="item in order.items" :key="item.menuId">{{ item.name.ko }} {{ item.qty }}</p>
        <button v-if="column.action" :disabled="isPending" @click="mutate({ id: order.id, status: column.action.to })">
          {{ isChanging(order.id) ? '바꾸는 중…' : column.action.label }}
        </button>
      </article>
    </section>
  </main>
</template>
