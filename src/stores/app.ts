import { defineStore } from 'pinia'
import { ref } from 'vue'

interface OpenCLAWConfig {
  path: string
  version: string
  installed: boolean
  running: boolean
}

export const useAppStore = defineStore('app', () => {
  const openclaw = ref<OpenCLAWConfig | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const initializeApp = async () => {
    loading.value = true
    try {
      // 检测 OpenCLAW 安装
      const result = await (window as any).electron.openclaw.detect()
      openclaw.value = result
    } catch (e) {
      error.value = String(e)
    } finally {
      loading.value = false
    }
  }

  const updateStatus = async () => {
    try {
      const result = await (window as any).electron.openclaw.status()
      openclaw.value = result.config
    } catch (e) {
      error.value = String(e)
    }
  }

  return {
    openclaw,
    loading,
    error,
    initializeApp,
    updateStatus,
  }
})
