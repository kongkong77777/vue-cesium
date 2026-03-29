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
      {
        path: 'Example4',
        name: 'Example4',
        component: () => import('@/views/Example4.vue'),
        meta: { title: '04-自定义地图与地图叠加', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example5',
        name: 'Example5',
        component: () => import('@/views/Example5.vue'),
        meta: { title: '05-添加地形', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example6',
        name: 'Example6',
        component: () => import('@/views/Example6.vue'),
        meta: { title: '06-坐标系与数值转换', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example7',
        name: 'Example7',
        component: () => import('@/views/Example7.vue'),
        meta: { title: '07-相机基础设置', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example8',
        name: 'Example8',
        component: () => import('@/views/Example8.vue'),
        meta: { title: '08-相机动画与动态交互', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example9',
        name: 'Example9',
        component: () => import('@/views/Example9.vue'),
        meta: { title: '09-添加物体', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example10',
        name: 'Example10',
        component: () => import('@/views/Example10.vue'),
        meta: { title: '10-3D模型添加与设置', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example11',
        name: 'Example11',
        component: () => import('@/views/Example11.vue'),
        meta: { title: '11-创建primitive元素', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example12',
        name: 'Example12',
        component: () => import('@/views/Example12.vue'),
        meta: { title: '12-多个实体在同一个primitive', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example13',
        name: 'Example13',
        component: () => import('@/views/Example13.vue'),
        meta: { title: '13-修改primitive颜色', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example14',
        name: 'Example14',
        component: () => import('@/views/Example14.vue'),
        meta: { title: '14-与primitive和entity交互', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example15',
        name: 'Example15',
        component: () => import('@/views/Example15.vue'),
        meta: { title: '15-设置entity材质', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example16',
        name: 'Example16',
        component: () => import('@/views/Example16.vue'),
        meta: { title: '16-设置entity折线材质', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example17',
        name: 'Example17',
        component: () => import('@/views/Example17.vue'),
        meta: { title: '17-Appearance', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example18',
        name: 'Example18',
        component: () => import('@/views/Example18.vue'),
        meta: { title: '18-primitive材质', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example19',
        name: 'Example19',
        component: () => import('@/views/Example19.vue'),
        meta: { title: '19-GEOJSON数据展示和样式和修改', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example20',
        name: 'Example20',
        component: () => import('@/views/Example20.vue'),
        meta: { title: '20-kml教据生成全球科学研究所地理标记', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example21',
        name: 'Example21',
        component: () => import('@/views/Example21.vue'),
        meta: { title: '21-3DTiles与性能监控', icon: 'PictureRounded', showInMenu: true }
      },
      {
        path: 'Example22',
        name: 'Example22',
        component: () => import('@/views/Example22.vue'),
        meta: { title: '22-设置3DTiles样式', icon: 'PictureRounded', showInMenu: true }
      },
    ]
  }
]

const router = createRouter({ history: createWebHistory(), routes })
export default router