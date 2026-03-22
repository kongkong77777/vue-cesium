<template>
  <el-scrollbar height="40px">
    <el-menu :default-active="activeIndex" class="el-menu-demo" mode="horizontal" @select="handleSelect">
      <MenuRenderer :menu-list="menuRoutes" />
    </el-menu>
  </el-scrollbar>
  <router-view />
</template>

<script lang="ts" setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MenuRenderer from './components/MenuRenderer.vue'

const router = useRouter()
const route = useRoute()

const menuRoutes = computed(() => {
    // 过滤出需要显示在菜单中的路由（showInMenu !== false）
    return router.options.routes.filter(route => route.meta?.showInMenu !== false)
})

const activeIndex = ref(route.path)

// 监听路由变化，更新高亮
watch(
    () => route.path,
    (newPath) => {
        activeIndex.value = newPath
    },
    { immediate: true }
)

const handleSelect = (key: string) => {
    activeIndex.value = key
}
</script>