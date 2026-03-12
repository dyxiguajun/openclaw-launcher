<template>
  <div id="app" class="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
    <router-view v-if="isLoaded" />
    <div v-else class="flex items-center justify-center h-screen">
      <div class="text-center">
        <div class="text-4xl mb-4">⚙️</div>
        <p class="text-white text-lg">加载中...</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const appStore = useAppStore()
const isLoaded = ref(false)

onMounted(async () => {
  await appStore.initializeApp()
  isLoaded.value = true
})
</script>

<style scoped>
#app {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,
    'Noto Sans', sans-serif;
}
</style>
