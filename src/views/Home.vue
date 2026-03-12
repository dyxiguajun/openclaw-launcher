<template>
  <div class="p-8">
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
      <!-- 状态卡片 -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
          <p class="text-slate-200 mb-2">运行状态</p>
          <p class="text-3xl font-bold mb-4">
            {{ appStore.openclaw.running ? '运行中' : '已停止' }}
          </p>
          <div
            :class="[
              'w-3 h-3 rounded-full',
              appStore.openclaw.running ? 'bg-green-400' : 'bg-red-400',
            ]"
          ></div>
        </div>

        <div class="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 text-white">
          <p class="text-slate-200 mb-2">版本</p>
          <p class="text-3xl font-bold">{{ appStore.openclaw.version }}</p>
        </div>

        <div class="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-6 text-white">
          <p class="text-slate-200 mb-2">安装路径</p>
          <p class="text-sm truncate">{{ appStore.openclaw.path }}</p>
        </div>
      </div>

      <!-- 控制按钮 -->
      <div class="grid grid-cols-2 gap-6">
        <button
          v-if="!appStore.openclaw.running"
          @click="startOpenCLAW"
          :disabled="isLoading"
          class="bg-green-600 hover:bg-green-700 disabled:bg-slate-600 text-white font-semibold px-6 py-4 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <span v-if="!isLoading">▶️ 启动</span>
          <span v-else>⏳ 启动中...</span>
        </button>
        <button
          v-else
          @click="stopOpenCLAW"
          :disabled="isLoading"
          class="bg-red-600 hover:bg-red-700 disabled:bg-slate-600 text-white font-semibold px-6 py-4 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <span v-if="!isLoading">⏹️ 停止</span>
          <span v-else>⏳ 停止中...</span>
        </button>

        <button
          @click="goToModels"
          class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-4 rounded-lg transition-colors"
        >
          🤖 模型管理
        </button>

        <button
          @click="goToSettings"
          class="bg-slate-700 hover:bg-slate-600 text-white font-semibold px-6 py-4 rounded-lg transition-colors"
        >
          🔧 设置
        </button>
      </div>

      <!-- 快速统计 -->
      <div class="grid grid-cols-2 gap-6">
        <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 class="text-white font-semibold mb-4">⏰ 最近操作</h3>
          <p class="text-slate-400 text-sm">上次启动: 暂无</p>
        </div>

        <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 class="text-white font-semibold mb-4">💾 磁盘使用</h3>
          <p class="text-slate-400 text-sm">计算中...</p>
        </div>
      </div>
    </div>

    <!-- 消息提示 -->
    <div v-if="message" class="fixed bottom-4 right-4 bg-slate-800 text-white px-6 py-3 rounded-lg shadow-lg">
      {{ message }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const appStore = useAppStore()
const isLoading = ref(false)
const message = ref('')

const startOpenCLAW = async () => {
  isLoading.value = true
  try {
    const result = await (window as any).electron.openclaw.start()
    message.value = result.message
    if (result.success) {
      await appStore.updateStatus()
    }
  } catch (error) {
    message.value = '启动失败'
  } finally {
    isLoading.value = false
  }
}

const stopOpenCLAW = async () => {
  isLoading.value = true
  try {
    const result = await (window as any).electron.openclaw.stop()
    message.value = result.message
    if (result.success) {
      await appStore.updateStatus()
    }
  } catch (error) {
    message.value = '停止失败'
  } finally {
    isLoading.value = false
  }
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
      // 这里应该保存路径并刷新
      await appStore.initializeApp()
    }
  } catch (error) {
    message.value = '定位失败'
  }
}
</script>
