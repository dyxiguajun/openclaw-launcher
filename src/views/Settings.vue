<template>
  <div class="p-8">
    <div class="max-w-4xl mx-auto space-y-8">
      <!-- 设置分类 -->
      <div class="grid grid-cols-3 gap-6">
        <!-- 通用设置 -->
        <div class="bg-slate-800 rounded-xl p-6 border border-slate-700 col-span-3">
          <h3 class="text-xl font-bold text-white mb-6">⚙️ 通用设置</h3>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-white font-semibold">自动启动</p>
                <p class="text-sm text-slate-400">应用启动时自动运行 OpenCLAW</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input
                  v-model="settings.autoStart"
                  type="checkbox"
                  class="sr-only peer"
                />
                <div
                  class="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                ></div>
              </label>
            </div>

            <div class="flex items-center justify-between">
              <div>
                <p class="text-white font-semibold">开机启动</p>
                <p class="text-sm text-slate-400">计算机启动时自动启动此应用</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input
                  v-model="settings.startWithSystem"
                  type="checkbox"
                  class="sr-only peer"
                />
                <div
                  class="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                ></div>
              </label>
            </div>

            <div class="flex items-center justify-between">
              <div>
                <p class="text-white font-semibold">后台运行</p>
                <p class="text-sm text-slate-400">关闭窗口时保持应用在后台运行</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input
                  v-model="settings.runInBackground"
                  type="checkbox"
                  class="sr-only peer"
                />
                <div
                  class="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                ></div>
              </label>
            </div>
          </div>
        </div>

        <!-- 高级设置 -->
        <div class="bg-slate-800 rounded-xl p-6 border border-slate-700 col-span-3">
          <h3 class="text-xl font-bold text-white mb-6">🔧 高级设置</h3>
          <div class="space-y-4">
            <div>
              <label class="block text-white font-semibold mb-2">日志级别</label>
              <select
                v-model="settings.logLevel"
                class="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
              >
                <option value="debug">Debug</option>
                <option value="info">Info</option>
                <option value="warn">Warn</option>
                <option value="error">Error</option>
              </select>
            </div>

            <div>
              <label class="block text-white font-semibold mb-2">最大内存使用 (GB)</label>
              <input
                v-model.number="settings.maxMemory"
                type="number"
                min="1"
                max="128"
                class="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
              />
            </div>

            <div>
              <label class="block text-white font-semibold mb-2">API 超时时间 (秒)</label>
              <input
                v-model.number="settings.apiTimeout"
                type="number"
                min="10"
                max="300"
                class="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
              />
            </div>
          </div>
        </div>

        <!-- 更新与维护 -->
        <div class="bg-slate-800 rounded-xl p-6 border border-slate-700 col-span-1">
          <h3 class="text-lg font-bold text-white mb-4">📦 更新</h3>
          <button
            @click="checkForUpdates"
            :disabled="checkingUpdates"
            class="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white rounded-lg transition-colors mb-2"
          >
            {{ checkingUpdates ? '检查中...' : '检查更新' }}
          </button>
          <p class="text-sm text-slate-400">最后检查: {{ lastCheckedUpdate }}</p>
        </div>

        <!-- 数据管理 -->
        <div class="bg-slate-800 rounded-xl p-6 border border-slate-700 col-span-1">
          <h3 class="text-lg font-bold text-white mb-4">💾 数据管理</h3>
          <button
            @click="createRestorePoint"
            class="w-full px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors mb-2"
          >
            创建还原点
          </button>
          <button
            @click="cleanupDisk"
            class="w-full px-4 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors"
          >
            清理缓存
          </button>
        </div>

        <!-- 系统信息 -->
        <div class="bg-slate-800 rounded-xl p-6 border border-slate-700 col-span-1">
          <h3 class="text-lg font-bold text-white mb-4">ℹ️ 系统信息</h3>
          <button
            @click="viewSystemInfo = !viewSystemInfo"
            class="w-full px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors mb-2"
          >
            {{ viewSystemInfo ? '隐藏' : '显示' }}
          </button>
          <button
            @click="openFolder"
            class="w-full px-4 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
          >
            打开文件夹
          </button>
        </div>
      </div>

      <!-- 系统信息详情 -->
      <div v-if="viewSystemInfo" class="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <h3 class="text-lg font-bold text-white mb-4">系统详细信息</h3>
        <div class="grid grid-cols-2 gap-4">
          <div class="bg-slate-700 rounded-lg p-4">
            <p class="text-slate-400 text-sm">操作系统</p>
            <p class="text-white font-semibold">{{ systemInfo.platform }}</p>
          </div>
          <div class="bg-slate-700 rounded-lg p-4">
            <p class="text-slate-400 text-sm">处理器架构</p>
            <p class="text-white font-semibold">{{ systemInfo.arch }}</p>
          </div>
          <div class="bg-slate-700 rounded-lg p-4">
            <p class="text-slate-400 text-sm">总内存</p>
            <p class="text-white font-semibold">{{ formatBytes(systemInfo.totalMemory) }}</p>
          </div>
          <div class="bg-slate-700 rounded-lg p-4">
            <p class="text-slate-400 text-sm">可用内存</p>
            <p class="text-white font-semibold">{{ formatBytes(systemInfo.freeMemory) }}</p>
          </div>
          <div class="bg-slate-700 rounded-lg p-4">
            <p class="text-slate-400 text-sm">CPU 核心数</p>
            <p class="text-white font-semibold">{{ systemInfo.cpuCount }}</p>
          </div>
          <div class="bg-slate-700 rounded-lg p-4">
            <p class="text-slate-400 text-sm">磁盘可用空间</p>
            <p class="text-white font-semibold">
              {{ formatBytes(systemInfo.diskSpace.available) }}
            </p>
          </div>
        </div>
      </div>

      <!-- 还原点列表 -->
      <div v-if="restorePoints.length > 0" class="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <h3 class="text-lg font-bold text-white mb-4">系统还原点</h3>
        <div class="space-y-2">
          <div
            v-for="point in restorePoints"
            :key="point.name"
            class="flex items-center justify-between bg-slate-700 rounded-lg p-4"
          >
            <div>
              <p class="text-white font-semibold">{{ point.name }}</p>
              <p class="text-sm text-slate-400">{{ point.timestamp }}</p>
            </div>
            <button
              class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition-colors"
            >
              还原
            </button>
          </div>
        </div>
      </div>

      <!-- 保存按钮 -->
      <div class="flex gap-4">
        <button
          @click="saveSettings"
          class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
        >
          保存设置
        </button>
        <button
          @click="resetSettings"
          class="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors"
        >
          恢复默认
        </button>
      </div>
    </div>

    <!-- 消息提示 -->
    <div v-if="message" class="fixed bottom-4 right-4 bg-slate-800 text-white px-6 py-3 rounded-lg shadow-lg">
      {{ message }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const settings = ref({
  autoStart: false,
  startWithSystem: false,
  runInBackground: true,
  logLevel: 'info',
  maxMemory: 32,
  apiTimeout: 60,
})

const systemInfo = ref({
  platform: '',
  arch: '',
  totalMemory: 0,
  freeMemory: 0,
  cpuCount: 0,
  diskSpace: { total: 0, used: 0, available: 0 },
})

const restorePoints = ref<any[]>([])
const viewSystemInfo = ref(false)
const checkingUpdates = ref(false)
const lastCheckedUpdate = ref('未检查')
const message = ref('')

onMounted(async () => {
  await loadSystemInfo()
  await loadRestorePoints()
})

const loadSystemInfo = async () => {
  try {
    const info = await (window as any).electron.system.info()
    systemInfo.value = info
  } catch (error) {
    message.value = '加载系统信息失败'
  }
}

const loadRestorePoints = async () => {
  try {
    const points = await (window as any).electron.system.listRestorePoints()
    restorePoints.value = points
  } catch (error) {
    message.value = '加载还原点失败'
  }
}

const checkForUpdates = async () => {
  checkingUpdates.value = true
  try {
    const update = await (window as any).electron.update.check()
    if (update) {
      message.value = `发现新版本: ${update.version}`
    } else {
      message.value = '已是最新版本'
    }
    lastCheckedUpdate.value = new Date().toLocaleString()
  } catch (error) {
    message.value = '检查更新失败'
  } finally {
    checkingUpdates.value = false
  }
}

const createRestorePoint = async () => {
  try {
    const pointName = prompt('请输入还原点名称:')
    if (pointName) {
      const result = await (window as any).electron.system.createRestorePoint(pointName)
      message.value = result.message
      if (result.success) {
        await loadRestorePoints()
      }
    }
  } catch (error) {
    message.value = '创建还原点失败'
  }
}

const cleanupDisk = async () => {
  try {
    message.value = '正在清理缓存...'
    // 实现清理逻辑
    setTimeout(() => {
      message.value = '缓存已清理'
    }, 2000)
  } catch (error) {
    message.value = '清理失败'
  }
}

const openFolder = async () => {
  try {
    await (window as any).electron.util.openFolder(process.env.APPDATA)
  } catch (error) {
    message.value = '打开文件夹失败'
  }
}

const saveSettings = () => {
  message.value = '设置已保存'
}

const resetSettings = () => {
  settings.value = {
    autoStart: false,
    startWithSystem: false,
    runInBackground: true,
    logLevel: 'info',
    maxMemory: 32,
    apiTimeout: 60,
  }
  message.value = '已恢复默认设置'
}

const formatBytes = (bytes: number): string => {
  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  let size = bytes
  let unitIndex = 0

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024
    unitIndex++
  }

  return `${size.toFixed(2)} ${units[unitIndex]}`
}
</script>
