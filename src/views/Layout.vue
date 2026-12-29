<template>
  <div class="flex h-screen bg-slate-900">
    <!-- 侧边栏 -->
    <aside class="flex w-64 shrink-0 flex-col bg-slate-800 border-r border-slate-700 overflow-y-auto">
      <div class="p-6">
        <div class="flex items-center gap-2 mb-8">
          <div class="text-3xl">🚀</div>
          <h1 class="text-xl font-bold text-white">OpenCLAW</h1>
        </div>
        
        <nav class="space-y-2">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            :class="[
              'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
              $route.path.includes(item.path)
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-700',
            ]"
          >
            <span>{{ item.icon }}</span>
            <span>{{ item.label }}</span>
          </router-link>
        </nav>
      </div>

      <!-- 底部信息 -->
      <div class="mt-auto p-6 border-t border-slate-700">
        <div v-if="appStore.openclaw" class="text-sm space-y-1">
          <p class="text-slate-400">OpenCLAW</p>
          <p class="text-white font-medium">{{ appStore.openclaw.version }}</p>
          <p
            :class="[
              'text-xs font-medium',
              appStore.openclaw.running ? 'text-green-400' : 'text-red-400',
            ]"
          >
            {{ appStore.openclaw.running ? '● 运行中' : '● 已停止' }}
          </p>
        </div>
        <div v-else class="text-sm text-slate-400">
          未安装
        </div>
      </div>
    </aside>

    <!-- 主内容区域 -->
    <main class="flex-1 min-w-0 flex flex-col">
      <!-- 顶部栏 -->
      <header class="bg-slate-800 border-b border-slate-700 px-8 py-4">
        <div class="flex items-center justify-between">
          <h2 class="text-2xl font-bold text-white">
            {{ currentPageTitle }}
          </h2>
          <div class="flex items-center gap-4">
            <span class="text-sm text-amber-200">启动器已停止维护 · 2026-12-29</span>
            <button
              @click="refreshStatus"
              class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              刷新
            </button>
          </div>
        </div>
      </header>

      <!-- 页面内容 -->
      <div class="flex-1 overflow-y-auto">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const appStore = useAppStore()

const navItems = [
  { path: '/home', label: '主页', icon: '🏠' },
  { path: '/models', label: '模型管理', icon: '🤖' },
  { path: '/api', label: 'API 管理', icon: '⚙️' },
  { path: '/settings', label: '设置', icon: '🔧' },
]

const currentPageTitle = computed(() => {
  const item = navItems.find(nav => route.path.includes(nav.path))
  return item?.label || 'OpenCLAW Launcher'
})

const refreshStatus = async () => {
  await appStore.updateStatus()
}
</script>
