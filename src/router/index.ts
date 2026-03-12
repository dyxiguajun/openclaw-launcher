import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    component: () => import('@/views/Layout.vue'),
    children: [
      {
        path: '',
        redirect: '/home',
      },
      {
        path: 'home',
        component: () => import('@/views/Home.vue'),
        meta: { title: '主页' },
      },
      {
        path: 'install',
        component: () => import('@/views/Install.vue'),
        meta: { title: '安装' },
      },
      {
        path: 'models',
        component: () => import('@/views/Models.vue'),
        meta: { title: '模型管理' },
      },
      {
        path: 'settings',
        component: () => import('@/views/Settings.vue'),
        meta: { title: '设置' },
      },
      {
        path: 'api',
        component: () => import('@/views/API.vue'),
        meta: { title: 'API 管理' },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
