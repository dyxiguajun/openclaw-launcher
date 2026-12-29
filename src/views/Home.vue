<template>
  <div class="p-8 max-w-7xl mx-auto">
    <!-- 如果未安装 -->
    <div v-if="!appStore.openclaw || !appStore.openclaw.installed" class="max-w-2xl mx-auto">
      <div class="bg-slate-800 rounded-xl p-8 border border-slate-700">
        <div class="text-center mb-8">
          <div class="text-6xl mb-4">📦</div>
          <h2 class="text-2xl font-bold text-white mb-2">OpenCLAW 未安装</h2>
          <p class="text-slate-400">请安装 OpenCLAW 以体验完整功能</p>
        </div>
        <div class="space-y-4">
          <button
            @click="goToInstall"
            class="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
          >
            下载并安装
          </button>
          <button
            @click="locateOpenCLAW"
            class="w-full px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors"
          >
            手动定位目录
          </button>
        </div>
      </div>
    </div>

    <!-- 如果已安装 -->
    <div v-else class="space-y-8">
      <!-- 顶部状态栏 -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <!-- 运行状态 -->
        <div class="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-5 text-white">
          <div class="flex items-center justify-between mb-2">
            <span class="text-slate-200 text-sm">运行状态</span>
            <div :class="[
              'w-3 h-3 rounded-full',
              appStore.openclaw.running ? 'bg-green-400 animate-pulse' : 'bg-red-400'
            ]"></div>
          </div>
          <p class="text-2xl font-bold">
            {{ appStore.openclaw.running ? '运行中' : '已停止' }}
          </p>
        </div>

        <!-- 版本信息 -->
        <div class="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-5 text-white">
          <p class="text-slate-200 text-sm mb-2">版本</p>
          <p class="text-2xl font-bold">{{ appStore.openclaw.version }}</p>
        </div>

        <!-- 端口 -->
        <div class="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-5 text-white">
          <p class="text-slate-200 text-sm mb-2">网关端口</p>
          <p class="text-2xl font-bold">{{ appStore.openclaw.port || '18789' }}</p>
        </div>

        <!-- 路径 -->
        <div class="bg-gradient-to-br from-slate-600 to-slate-700 rounded-xl p-5 text-white">
          <p class="text-slate-200 text-sm mb-2">安装路径</p>
          <p class="text-xs truncate" :title="appStore.openclaw.path">{{ appStore.openclaw.path }}</p>
        </div>
      </div>

      <!-- 主要操作区 -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- 启动/停止控制 -->
        <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 class="text-white font-semibold text-lg mb-4 flex items-center gap-2">
            <span>⚡</span> 运行控制
          </h3>
          <div class="space-y-3">
            <button
              v-if="!appStore.openclaw.running"
              @click="startOpenCLAW"
              :disabled="isLoading"
              class="w-full bg-green-600 hover:bg-green-700 disabled:bg-slate-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <span>{{ isLoading ? '⏳' : '▶️' }}</span>
              <span>{{ isLoading ? '启动中...' : '启动 OpenCLAW' }}</span>
            </button>
            <button
              v-else
              @click="stopOpenCLAW"
              :disabled="isLoading"
              class="w-full bg-red-600 hover:bg-red-700 disabled:bg-slate-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <span>{{ isLoading ? '⏳' : '⏹️' }}</span>
              <span>{{ isLoading ? '停止中...' : '停止 OpenCLAW' }}</span>
            </button>

            <p v-if="appStore.openclaw.running" class="text-sm text-slate-300">
              停止操作会影响所有同名进程，请先保存正在进行的任务。
            </p>
          </div>
        </div>

        <!-- 快速访问 -->
        <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 class="text-white font-semibold text-lg mb-4 flex items-center gap-2">
            <span>🚀</span> 快速访问
          </h3>
          <div class="grid grid-cols-2 gap-3">
            <button
              @click="goToModels"
              class="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <span>🤖</span>
              <span>模型管理</span>
            </button>
            <button
              @click="goToSettings"
              class="bg-purple-600 hover:bg-purple-700 text-white font-medium px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <span>⚙️</span>
              <span>系统设置</span>
            </button>
            <button
              @click="openControlUI"
              class="bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <span>🌐</span>
              <span>Control UI</span>
            </button>
            <button
              @click="goToInstall"
              class="bg-slate-700 hover:bg-slate-600 text-white font-medium px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <span>📦</span>
              <span>安装管理</span>
            </button>
          </div>
        </div>
      </div>

      <!-- 统计信息 -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="bg-slate-800 rounded-xl p-5 border border-slate-700">
          <h4 class="text-white font-medium mb-2 text-sm">⏰ 最近操作</h4>
          <p class="text-slate-400 text-xs">
            上次启动：{{ lastAction?.start || '暂无记录' }}
          </p>
          <p class="text-slate-400 text-xs">
            上次停止：{{ lastAction?.stop || '暂无记录' }}
          </p>
        </div>
        <div class="bg-slate-800 rounded-xl p-5 border border-slate-700">
          <h4 class="text-white font-medium mb-2 text-sm">磁盘可用空间</h4>
          <p class="text-slate-300 text-sm">{{ diskFree }}</p>
        </div>
        <div class="bg-slate-800 rounded-xl p-5 border border-slate-700">
          <h4 class="text-white font-medium mb-2 text-sm">系统信息</h4>
          <p class="text-slate-300 text-sm">{{ platform }}</p>
        </div>
      </div>
    </div>

    <!-- 消息提示 -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="transform translate-y-2 opacity-0"
      enter-to-class="transform translate-y-0 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="transform translate-y-0 opacity-100"
      leave-to-class="transform translate-y-2 opacity-0"
    >
      <div v-if="message" class="fixed bottom-4 right-4 z-50">
        <div :class="[
          'px-6 py-3 rounded-lg shadow-lg text-white',
          messageType === 'success' ? 'bg-green-600' : messageType === 'error' ? 'bg-red-600' : 'bg-slate-800'
        ]">
          {{ message }}
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const appStore = useAppStore()
const isLoading = ref(false)
const message = ref('')
const messageType = ref<'success' | 'error' | 'info'>('info')
const lastAction = ref<{ start?: string; stop?: string }>({})
const platform = ref('未获取')
const diskFree = ref('未获取')

const showMessage = (msg: string, type: 'success' | 'error' | 'info' = 'info') => {
  message.value = msg
  messageType.value = type
  setTimeout(() => {
    message.value = ''
  }, 3000)
}

const startOpenCLAW = async () => {
  isLoading.value = true
  try {
    const result = await (window as any).electron.openclaw.start()
    showMessage(result.message || '启动成功', result.success ? 'success' : 'error')
    if (result.success) {
      await appStore.updateStatus()
      lastAction.value.start = new Date().toLocaleString()
    }
  } catch (error: any) {
    showMessage(error.message || '启动失败', 'error')
  } finally {
    isLoading.value = false
  }
}

const stopOpenCLAW = async () => {
  if (!window.confirm('将尝试强制结束所有 openclaw.exe 进程，可能中断其他任务。确定继续吗？')) return
  isLoading.value = true
  try {
    const result = await (window as any).electron.openclaw.stop()
    showMessage(result.success ? '已发送停止请求，请核对运行状态' : (result.message || '停止失败'), result.success ? 'info' : 'error')
    if (result.success) {
      await appStore.updateStatus()
      lastAction.value.stop = new Date().toLocaleString()
    }
  } catch (error: any) {
    showMessage(error.message || '停止失败', 'error')
  } finally {
    isLoading.value = false
  }
}

const openControlUI = () => {
  const port = appStore.openclaw.port || 18789
  const url = `http://localhost:${port}`
  window.open(url, '_blank')
}

const goToInstall = () => {
  router.push('/install')
}

const goToModels = () => {
  router.push('/models')
}

const goToSettings = () => {
  router.push('/settings')
}

const locateOpenCLAW = async () => {
  try {
    const path = await (window as any).electron.openclaw.locate()
    if (path) {
      await appStore.initializeApp()
      showMessage('定位成功', 'success')
    }
  } catch (error: any) {
    showMessage(error.message || '定位失败', 'error')
  }
}

onMounted(async () => {
  const system = (window as any).electron?.system
  if (!system?.info) return
  try {
    const info = await system.info()
    platform.value = [info.platform, info.arch].filter(Boolean).join(' · ') || '未获取'
    const disk = info.diskSpace
    if (disk?.total > 0 && Number.isFinite(disk.available) && disk.available >= 0) {
      diskFree.value = `${(disk.available / 1024 ** 3).toFixed(1)} GiB`
    }
  } catch {
    // The gateway controls remain available if system information cannot be read.
  }
})
</script>
