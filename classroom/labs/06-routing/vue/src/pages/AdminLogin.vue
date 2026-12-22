<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.ts'

const router = useRouter()
const auth = useAuthStore()
const id = ref('')
const password = ref('')
const failed = ref(false)

async function submit() {
  failed.value = !(await auth.login(id.value, password.value))
  if (!failed.value) router.replace('/admin/stores/101/menus')
}
</script>

<template>
  <h1>사장님 로그인</h1>
  <form class="form" @submit.prevent="submit">
    <label>아이디 <input v-model="id" name="id" autocomplete="username" /></label>
    <label>비밀번호 <input v-model="password" name="password" type="password" autocomplete="current-password" /></label>
    <p v-if="failed" class="error">아이디나 비밀번호가 맞지 않습니다</p>
    <button class="submit">로그인</button>
  </form>
  <p class="note">연습용 계정: owner101 / golmok!23 · <RouterLink to="/stores/101/menu">손님 메뉴판</RouterLink></p>
</template>

<style scoped>
.form { display: grid; gap: 0.5rem; margin-top: 1rem; }
.form label { display: flex; gap: 0.75rem; align-items: center; }
.form input { flex: 1; min-height: 2.75rem; padding: 0 0.75rem; border: 1px solid #8c959f; border-radius: 0.5rem; font: inherit; }
.error { margin: 0; color: #cf222e; }
.submit { border-color: #1f6feb; background: #1f6feb; color: #fff; font-weight: 700; }
</style>
