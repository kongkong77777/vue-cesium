<template>
  <template v-for="item in menuList" :key="item.path">
    <el-sub-menu
      v-if="item.children && item.children.length"
      :index="resolvePath(item.path)"
    >
      <template #title>
        <el-icon v-if="item.meta?.icon"><component :is="item.meta.icon" /></el-icon>
        <span>{{ item.meta?.title }}</span>
      </template>
      <MenuRenderer :menu-list="item.children" :base-path="resolvePath(item.path)" />
    </el-sub-menu>
    <el-menu-item v-else :index="resolvePath(item.path)" @click="router.push(resolvePath(item.path))">
      <el-icon v-if="item.meta?.icon"><component :is="item.meta.icon" /></el-icon>
      <span>{{ item.meta?.title }}</span>
    </el-menu-item>
  </template>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const props = defineProps<{
  menuList: RouteRecordRaw[]
  basePath?: string
}>()

const router = useRouter()

const resolvePath = (path: string) => {
  if (path.startsWith('/')) return path
  const base = props.basePath || ''
  return base ? `${base}/${path}` : path
}
</script>

<style>
.el-menu--horizontal {
    height:40px;
}
</style>