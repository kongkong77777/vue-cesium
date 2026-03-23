import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { title: '首页', icon: 'House', showInMenu: true }
  },
  {
    path: '/example',
    name: 'Example',
    meta: { title: '示例', icon: 'Grid', showInMenu: true },
    children: [
      {
        path: 'Example1',
        name: 'Example1',
        component: () => import('@/views/Example1.vue'),
        meta: { title: '01-基础配置', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example2',
        name: 'Example2',
        component: () => import('@/views/Example2.vue'),
        meta: { title: '02-viewer查看器', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example3',
        name: 'Example3',
        component: () => import('@/views/Example3.vue'),
        meta: { title: '03-天空盒子', icon: 'PictureRounded', showInMenu: true }
      },
    ]
  }
]

const router = createRouter({ history: createWebHistory(), routes })
export default router