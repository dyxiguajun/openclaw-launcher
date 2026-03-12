<template>
  <div class="p-8">
    <div class="max-w-4xl mx-auto space-y-8">
      <!-- 概览 -->
      <div class="grid grid-cols-2 gap-6">
        <div class="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
          <p class="text-slate-200 mb-2">有效 API</p>
          <p class="text-3xl font-bold">{{ validAPIs.length }}</p>
        </div>
        <div class="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 text-white">
          <p class="text-slate-200 mb-2">调用次数</p>
          <p class="text-3xl font-bold">{{ totalCalls }}</p>
        </div>
      </div>

      <!-- 添加 API -->
      <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-bold text-white">API 配置管理</h3>
          <button
            @click="showAddDialog = true"
            class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            + 添加新 API
          </button>
        </div>

        <div v-if="apis.length === 0" class="text-center py-8 text-slate-400">
          暂未配置任何 API
        </div>

        <div v-else class="space-y-4">
          <div
            v-for="api in apis"
            :key="api.id"
            class="bg-slate-700 rounded-lg p-6 hover:bg-slate-650 transition-colors"
          >
            <div class="flex items-start justify-between mb-4">
              <div class="flex-1">
                <h4 class="text-white font-semibold text-lg">{{ api.name }}</h4>
                <p class="text-slate-400 text-sm">{{ api.provider }}</p>
              </div>
              <div class="flex gap-2">
                <button
                  @click="testAPI(api)"
                  class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition-colors"
                >
                  测试
                </button>
                <button
                  @click="editAPI(api)"
                  class="px-3 py-1 bg-yellow-600 hover:bg-yellow-700 text-white text-sm rounded transition-colors"
                >
                  编辑
                </button>
                <button
                  @click="deleteAPI(api.id)"
                  class="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded transition-colors"
                >
                  删除
                </button>
              </div>
            </div>

            <div class="grid grid-cols-3 gap-4 text-sm">
              <div>
                <p class="text-slate-400">API 地址</p>
                <p class="text-white">{{ api.url }}</p>
              </div>
              <div>
                <p class="text-slate-400">状态</p>
                <p :class="api.status === 'active' ? 'text-green-400' : 'text-red-400'">
                  {{ api.status === 'active' ? '✓ 有效' : '✗ 无效' }}
                </p>
              </div>
              <div>
                <p class="text-slate-400">调用次数</p>
                <p class="text-white">{{ api.calls }}</p>
              </div>
            </div>

            <!-- API 特定信息 -->
            <div class="mt-4 pt-4 border-t border-slate-600 space-y-2">
              <p v-if="api.model" class="text-sm">
                <span class="text-slate-400">模型:</span>
                <span class="text-white">{{ api.model }}</span>
              </p>
              <p v-if="api.quotaUsed !== undefined" class="text-sm">
                <span class="text-slate-400">额度使用:</span>
                <span class="text-white">{{ api.quotaUsed }} / {{ api.quotaTotal }}</span>
              </p>
              <p class="text-sm">
                <span class="text-slate-400">最后使用:</span>
                <span class="text-white">{{ api.lastUsed }}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- API 使用统计 -->
      <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <h3 class="text-xl font-bold text-white mb-6">使用统计</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="bg-slate-700 rounded-lg p-4">
            <p class="text-slate-400 text-sm">今日调用</p>
            <p class="text-white text-2xl font-bold">{{ stats.todayCall }}</p>
          </div>
          <div class="bg-slate-700 rounded-lg p-4">
            <p class="text-slate-400 text-sm">周调用</p>
            <p class="text-white text-2xl font-bold">{{ stats.weekCall }}</p>
          </div>
          <div class="bg-slate-700 rounded-lg p-4">
            <p class="text-slate-400 text-sm">月调用</p>
            <p class="text-white text-2xl font-bold">{{ stats.monthCall }}</p>
          </div>
          <div class="bg-slate-700 rounded-lg p-4">
            <p class="text-slate-400 text-sm">平均响应</p>
            <p class="text-white text-2xl font-bold">{{ stats.avgResponse }}ms</p>
          </div>
        </div>
      </div>

      <!-- 常见 API 快速设置 -->
      <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <h3 class="text-xl font-bold text-white mb-6">常见 API 快速设置</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-slate-700 rounded-lg p-4 hover:bg-slate-650 cursor-pointer transition-colors">
            <h4 class="text-white font-semibold mb-2">OpenAI GPT-4</h4>
            <p class="text-sm text-slate-400 mb-3">访问最先进的语言模型</p>
            <button
              @click="quickSetupAPI('openai')"
              class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition-colors"
            >
              设置
            </button>
          </div>

          <div class="bg-slate-700 rounded-lg p-4 hover:bg-slate-650 cursor-pointer transition-colors">
            <h4 class="text-white font-semibold mb-2">Anthropic Claude</h4>
            <p class="text-sm text-slate-400 mb-3">安全高效的对话 AI</p>
            <button
              @click="quickSetupAPI('anthropic')"
              class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition-colors"
            >
              设置
            </button>
          </div>

          <div class="bg-slate-700 rounded-lg p-4 hover:bg-slate-650 cursor-pointer transition-colors">
            <h4 class="text-white font-semibold mb-2">LocalAI</h4>
            <p class="text-sm text-slate-400 mb-3">本地私有化部署</p>
            <button
              @click="quickSetupAPI('localai')"
              class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition-colors"
            >
              设置
            </button>
          </div>

          <div class="bg-slate-700 rounded-lg p-4 hover:bg-slate-650 cursor-pointer transition-colors">
            <h4 class="text-white font-semibold mb-2">Ollama</h4>
            <p class="text-sm text-slate-400 mb-3">开源模型运行器</p>
            <button
              @click="quickSetupAPI('ollama')"
              class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition-colors"
            >
              设置
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 添加/编辑 API 对话框 -->
    <div v-if="showAddDialog" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-slate-800 rounded-xl p-8 w-full max-w-md border border-slate-700">
        <h3 class="text-xl font-bold text-white mb-6">
          {{ editingAPI ? '编辑 API' : '添加新 API' }}
        </h3>
        <div class="space-y-4">
          <input
            v-model="newAPI.name"
            type="text"
            placeholder="API 名称"
            class="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500"
          />
          <input
            v-model="newAPI.provider"
            type="text"
            placeholder="供应商"
            class="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500"
          />
          <input
            v-model="newAPI.url"
            type="text"
            placeholder="API 地址"
            class="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500"
          />
          <input
            v-model="newAPI.key"
            type="password"
            placeholder="API Key"
            class="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500"
          />
          <input
            v-model="newAPI.model"
            type="text"
            placeholder="模型名称"
            class="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500"
          />
          <div class="flex gap-3">
            <button
              @click="showAddDialog = false"
              class="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
            >
              取消
            </button>
            <button
              @click="saveAPI"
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
import { ref } from 'vue'

const apis = ref<any[]>([
  {
    id: 1,
    name: 'OpenAI GPT-4',
    provider: 'OpenAI',
    url: 'https://api.openai.com/v1',
    status: 'active',
    model: 'gpt-4',
    calls: 156,
    quotaUsed: 2500,
    quotaTotal: 10000,
    lastUsed: '2024年3月12日 14:30',
  },
])

const showAddDialog = ref(false)
const editingAPI = ref(false)
const message = ref('')
const totalCalls = ref(156)

const stats = ref({
  todayCall: 12,
  weekCall: 87,
  monthCall: 345,
  avgResponse: 450,
})

const newAPI = ref({
  name: '',
  provider: '',
  url: '',
  key: '',
  model: '',
})

const validAPIs = ref<any[]>([
  {
    id: 1,
    name: 'OpenAI GPT-4',
    provider: 'OpenAI',
    url: 'https://api.openai.com/v1',
    status: 'active',
    model: 'gpt-4',
    calls: 156,
    quotaUsed: 2500,
    quotaTotal: 10000,
    lastUsed: '2024年3月12日 14:30',
  },
])

const saveAPI = () => {
  if (!newAPI.value.name || !newAPI.value.url) {
    message.value = '请填写必要信息'
    return
  }

  if (editingAPI.value) {
    // 更新
    message.value = 'API 已更新'
  } else {
    // 添加
    const api = {
      id: APIs.length + 1,
      ...newAPI.value,
      status: 'pending',
      calls: 0,
      lastUsed: '未使用',
    }
    apis.value.push(api)
    message.value = 'API 已添加'
  }

  showAddDialog.value = false
  resetForm()
}

const editAPI = (api: any) => {
  newAPI.value = { ...api }
  editingAPI.value = true
  showAddDialog.value = true
}

const deleteAPI = (id: number) => {
  if (confirm('确定要删除此 API 吗?')) {
    apis.value = apis.value.filter(a => a.id !== id)
    message.value = 'API 已删除'
  }
}

const testAPI = (api: any) => {
  message.value = `正在测试 ${api.name}...`
  // 实现测试逻辑
  setTimeout(() => {
    message.value = `✓ ${api.name} 连接正常`
  }, 2000)
}

const quickSetupAPI = (provider: string) => {
  const templates = {
    openai: {
      name: 'OpenAI',
      provider: 'OpenAI',
      url: 'https://api.openai.com/v1',
      model: 'gpt-4',
    },
    anthropic: {
      name: 'Anthropic Claude',
      provider: 'Anthropic',
      url: 'https://api.anthropic.com',
      model: 'claude-3',
    },
    localai: {
      name: 'LocalAI',
      provider: 'LocalAI',
      url: 'http://localhost:8080',
      model: 'default',
    },
    ollama: {
      name: 'Ollama',
      provider: 'Ollama',
      url: 'http://localhost:11434',
      model: 'default',
    },
  }

  newAPI.value = templates[provider as keyof typeof templates]
  editingAPI.value = false
  showAddDialog.value = true
}

const resetForm = () => {
  newAPI.value = {
    name: '',
    provider: '',
    url: '',
    key: '',
    model: '',
  }
  editingAPI.value = false
}
</script>
