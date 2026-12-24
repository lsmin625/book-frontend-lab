import { createBrowserRouter, Navigate } from 'react-router'
import AdminLogin from './pages/AdminLogin.tsx'
import AdminMenus from './pages/AdminMenus.tsx'
import CustomerLayout from './pages/CustomerLayout.tsx'
import MenuBoard from './pages/MenuBoard.tsx'
import MenuDetail from './pages/MenuDetail.tsx'
import NotFound from './pages/NotFound.tsx'

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/stores/101/menu" replace /> },
  {
    path: '/stores/:storeId',
    Component: CustomerLayout,
    children: [
      { path: 'menu', Component: MenuBoard },
      { path: 'menu/:menuId', Component: MenuDetail },
    ],
  },
  { path: '/admin/login', Component: AdminLogin },
  { path: '/admin/stores/:storeId/menus', Component: AdminMenus },
  { path: '*', Component: NotFound },
])
