import { createRouter, createWebHistory } from 'vue-router'
import AdminLogin from './pages/AdminLogin.vue'
import AdminMenus from './pages/AdminMenus.vue'
import CustomerLayout from './pages/CustomerLayout.vue'
import MenuBoard from './pages/MenuBoard.vue'
import MenuDetail from './pages/MenuDetail.vue'
import NotFound from './pages/NotFound.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/stores/101/menu' },
    {
      path: '/stores/:storeId',
      component: CustomerLayout,
      children: [
        { path: 'menu', component: MenuBoard },
        { path: 'menu/:menuId', component: MenuDetail },
      ],
    },
    { path: '/admin/login', component: AdminLogin },
    { path: '/admin/stores/:storeId/menus', component: AdminMenus },
    { path: '/:pathMatch(.*)*', component: NotFound },
  ],
})
