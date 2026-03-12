<template>
  <div class="p-8">
    <div class="max-w-5xl mx-auto space-y-8">
      <!-- 标签选项卡 -->
      <div class="flex gap-4 border-b border-slate-700">
        <button
          v-for="tab in tabs"
          :key="tab"
          @click="activeTab = tab"
          :class="[
            'px-4 py-2 border-b-2 transition-colors',
            activeTab === tab
              ? 'border-blue-600 text-blue-400'
              : 'border-transparent text-slate-400 hover:text-slate-300',
          ]"
        >
          {{ tab }}
        </button>
      </div>

      <!-- 本地模型 -->
      <div v-if="activeTab === '本地模型'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h3 class="text-xl font-bold text-white">已安装的模型</h3>
          <button
            @click="showInstallDialog = true"
            class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            + 新增模型
          </button>
        </div>

        <div v-if="localModels.length === 0" class="bg-slate-800 rounded-xl p-8 text-center border border-slate-700">
          <p class="text-slate-400">暂无本地模型</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="model in localModels"
            :key="model.name"
            class="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-blue-600 transition-colors"
          >
            <div class="flex justify-between items-start mb-4">
              <div>
                <h4 class="text-white font-semibold">{{ model.name }}</h4>
                <p class="text-sm text-slate-400">{{ model.path }}</p>
              </div>
              <button
                @click="removeModel(model.name)"
                class="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded transition-colors"
              >
                删除
              </button>
            </div>
            <div v-if="model.size" class="text-sm text-slate-400">
              大小: {{ model.size }}
            </div>
          </div>
        </div>
      </div>

      <!-- 云端模型 -->
      <div v-if="activeTab === '云端模型'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h3 class="text-xl font-bold text-white">API 配置</h3>
          <button
            @click="showAPIDialog = true"
            class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            + 添加 API
          </button>
        </div>

        <div
          v-if="remoteModels.length === 0"
          class="bg-slate-800 rounded-xl p-8 text-center border border-slate-700"
        >
          <p class="text-slate-400">暂未配置云端模型 API</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="model in remoteModels"
            :key="model.name"
            class="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-blue-600 transition-colors"
          >
            <div class="flex justify-between items-start mb-4">
              <div>
                <h4 class="text-white font-semibold">{{ model.name }}</h4>
                <p class="text-sm text-slate-400">{{ model.remoteUrl }}</p>
              </div>
              <button
                @click="removeModel(model.name)"
                class="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded transition-colors"
              >
                删除
              </button>
            </div>
            <div class="text-sm text-slate-400">
              {{ model.apiKey ? '已配置' : '未配置' }}
            </div>
          </div>
        </div>
      </div>

      <!-- 模型库 -->
      <div v-if="activeTab === '模型库'" class="space-y-6">
        <h3 class="text-xl font-bold text-white">推荐模型</h3>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="recommended in recommendedModels"
            :key="recommended.id"
            class="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-blue-600 transition-colors"
          >
            <h4 class="text-white font-semibold mb-2">{{ recommended.name }}</h4>
            <p class="text-slate-400 text-sm mb-4">{{ recommended.description }}</p>
            <div class="flex items-center justify-between">
              <span class="text-sm text-slate-400">{{ recommended.size }}</span>
              <button
                @click="installRecommendedModel(recommended)"
                class="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm rounded transition-colors"
              >
                下载
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 安装对话框 -->
    <div v-if="showInstallDialog" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div class="bg-slate-800 rounded-xl p-8 w-full max-w-md border border-slate-700">
        <h3 class="text-xl font-bold text-white mb-6">添加本地模型</h3>
        <div class="space-y-4">
          <input
            v-model="newModelPath"
            type="text"
            placeholder="输入模型文件路径"
            class="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500"
          />
          <div class="flex gap-3">
            <button
              @click="showInstallDialog = false"
              class="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
            >
              取消
            </button>
            <button
              @click="installLocalModel"
              class="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              添加
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- API 配置对话框 -->
    <div v-if="showAPIDialog" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div class="bg-slate-800 rounded-xl p-8 w-full max-w-md border border-slate-700">
        <h3 class="text-xl font-bold text-white mb-6">添加 API</h3>
        <div class="space-y-4">
          <input
            v-model="apiConfig.name"
            type="text"
            placeholder="API 名称"
            class="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500"
          />
          <input
            v-model="apiConfig.url"
            type="text"
            placeholder="API 地址"
            class="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500"
          />
          <input
            v-model="apiConfig.key"
            type="password"
            placeholder="API Key"
            class="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500"
          />
          <div class="flex gap-3">
            <button
              @click="showAPIDialog = false"
              class="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
            >
              取消
            </button>
            <button
              @click="addAPI"
              class="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              保存
            </button>
          </div>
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
import { ref, onMounted } from 'vue'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()

const tabs = ['本地模型', '云端模型', '模型库']
const activeTab = ref('本地模型')

const localModels = ref<any[]>([])
const remoteModels = ref<any[]>([])
const showInstallDialog = ref(false)
const showAPIDialog = ref(false)
const newModelPath = ref('')
const message = ref('')

const apiConfig = ref({
  name: '',
  url: '',
  key: '',
})

const recommendedModels = [
  {
    id: 1,
    name: 'Llama 2-70B',
    description: '开源大语言模型，适合各种任务',
    size: '140GB',
  },
  {
    id: 2,
    name: 'Mistral-7B',
    description: '轻量级模型，运行速度快',
    size: '14GB',
  },
  {
    id: 3,
    name: 'Claude-3',
    description: '多模态模型，功能强大',
    size: '200GB',
  },
  {
    id: 4,
    name: 'GPT-4',
    description: '业界领先的大模型',
    size: 'API 方式',
  },
]

onMounted(async () => {
  await loadModels()
})

const loadModels = async () => {
  try {
    const models = await (window as any).electron.model.list()
    localModels.value = models.filter((m: any) => m.type === 'local')
    remoteModels.value = models.filter((m: any) => m.type === 'remote')
  } catch (error) {
    message.value = '加载模型失败'
  }
}

const installLocalModel = async () => {
  try {
    const result = await (window as any).electron.model.install(newModelPath.value)
    message.value = result.message
    if (result.success) {
      showInstallDialog.value = false
      newModelPath.value = ''
      await loadModels()
    }
  } catch (error) {
    message.value = '安装失败'
  }
}

const addAPI = async () => {
  try {
    const result = await (window as any).electron.model.configureRemote({
      apiUrl: apiConfig.value.url,
      apiKey: apiConfig.value.key,
      modelName: apiConfig.value.name,
    })
    message.value = result.message
    if (result.success) {
      showAPIDialog.value = false
      apiConfig.value = { name: '', url: '', key: '' }
      await loadModels()
    }
  } catch (error) {
    message.value = '配置失败'
  }
}

const removeModel = async (modelName: string) => {
  if (confirm(`确定要删除 ${modelName} 吗?`)) {
    try {
      const result = await (window as any).electron.model.remove(modelName)
      message.value = result.message
      if (result.success) {
        await loadModels()
      }
    } catch (error) {
      message.value = '删除失败'
    }
  }
}

const installRecommendedModel = (model: any) => {
  message.value = `正在下载 ${model.name}...`
  // 实现下载逻辑
}
</script>
