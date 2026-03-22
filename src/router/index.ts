import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/home',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { title: '首页', icon: 'House', showInMenu: true }
  },
  {
    path: '/example',
    name: 'Example',
    meta: { title: '示例', icon: 'Folder', showInMenu: true },
    children: [
      {
        path: 'example1',
        name: 'Example1',
        component: () => import('@/views/Example1.vue'),
        meta: { title: '示例1', icon: 'Document', showInMenu: true }
      },
    ]
  }
]

const router = createRouter({ history: createWebHistory(), routes })
export default router