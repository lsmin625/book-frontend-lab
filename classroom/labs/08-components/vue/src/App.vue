<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { deleteMenu, fetchMenus, updateSoldOut, type Menu } from './api.ts'

const categories = [
  { id: 'snack', name: '분식' },
  { id: 'drinks', name: '음료' },
]

// 서버에 저장된 메뉴 - 손님의 메뉴판 미리보기는 이 값으로 그린다
const menus = ref<Menu[]>([])
// 저장하기 전의 품절 표시
const draft = reactive<Record<number, boolean>>({})
const keyword = ref('')
const opened = reactive<Record<string, boolean>>({ snack: true })
const deleting = ref<Menu | null>(null)
const message = ref('')

async function load() {
  menus.value = await fetchMenus()
  for (const menu of menus.value) draft[menu.id] = menu.soldOut
}
onMounted(load)

const found = computed(() => menus.value.filter((menu) => menu.name.includes(keyword.value.trim())))
const menusOf = (category: string) => found.value.filter((menu) => menu.category === category)
const changed = computed(() => menus.value.filter((menu) => draft[menu.id] !== menu.soldOut))

async function save() {
  for (const menu of changed.value) await updateSoldOut(menu.id, draft[menu.id] ?? false)
  await load()
  message.value = '저장했습니다'
  setTimeout(() => (message.value = ''), 2000)
}

async function remove() {
  if (!deleting.value) return
  await deleteMenu(deleting.value.id)
  deleting.value = null
  await load()
}
</script>

<template>
  <header class="top"><b>골목분식</b><span>메뉴 관리</span></header>
  <main class="layout">
    <section>
      <h1>메뉴 관리</h1>
      <input v-model="keyword" class="search" placeholder="메뉴 이름으로 찾기" aria-label="메뉴 이름으로 찾기" />
      <div class="list">
        <template v-for="category in categories" :key="category.id">
          <div v-if="menusOf(category.id).length" class="category">
            <div class="category-head" @click="opened[category.id] = !opened[category.id]">
              {{ category.name }} <span>{{ opened[category.id] ? '▾' : '▸' }}</span>
            </div>
            <ul v-if="opened[category.id]">
              <li v-for="menu in menusOf(category.id)" :key="menu.id">
                <span>{{ menu.name }}</span>
                <span class="price">{{ menu.price.toLocaleString() }}원</span>
                <label class="soldout"><input v-model="draft[menu.id]" type="checkbox" /> 품절</label>
                <button class="danger" @click="deleting = menu">삭제</button>
              </li>
            </ul>
          </div>
        </template>
      </div>
      <div class="actions">
        <span class="message">{{ message }}</span>
        <button class="primary" :disabled="!changed.length" @click="save">저장</button>
      </div>
    </section>
    <aside class="preview">
      <h2>손님의 메뉴판 미리보기</h2>
      <ul>
        <li v-for="menu in menus" :key="menu.id" :class="{ off: menu.soldOut }">
          <span>{{ menu.name }}</span>
          <span>{{ menu.soldOut ? '품절' : menu.price.toLocaleString() + '원' }}</span>
        </li>
      </ul>
      <p class="hint">서버에 저장된 값으로 그린 화면</p>
    </aside>
  </main>
  <div v-if="deleting" class="backdrop" @click="deleting = null">
    <div class="dialog" @click.stop>
      <p><b>{{ deleting.name }}</b> 메뉴를 삭제할까요?</p>
      <div class="dialog-actions">
        <button @click="deleting = null">취소</button>
        <button class="danger" @click="remove">삭제</button>
      </div>
    </div>
  </div>
</template>
