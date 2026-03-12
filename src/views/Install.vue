<template>
  <div class="p-8">
    <div class="max-w-3xl mx-auto">
      <!-- 安装向导 -->
      <div class="bg-slate-800 rounded-xl p-8 border border-slate-700">
        <h2 class="text-2xl font-bold text-white mb-8">安装向导</h2>

        <!-- 步骤指示器 -->
        <div class="flex justify-between mb-12">
          <div
            v-for="(step, index) in steps"
            :key="index"
            class="flex-1 text-center"
          >
            <div
              :class="[
                'w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center font-bold text-white',
                currentStep === index
                  ? 'bg-blue-600'
                  : currentStep > index
                    ? 'bg-green-600'
                    : 'bg-slate-600',
              ]"
            >
              {{ index + 1 }}
            </div>
            <p class="text-sm text-slate-300">{{ step }}</p>
          </div>
        </div>

        <!-- 步骤内容 -->
        <div class="space-y-6">
          <!-- 第一步: 选择安装位置 -->
          <div v-if="currentStep === 0" class="space-y-4">
            <h3 class="text-white font-semibold text-lg">选择安装位置</h3>
            <div class="space-y-3">
              <div
                v-for="option in installOptions"
                :key="option.id"
                @click="selectedInstallPath = option.path"
                :class="[
                  'p-4 rounded-lg border-2 cursor-pointer transition-colors',
                  selectedInstallPath === option.path
                    ? 'border-blue-600 bg-blue-600 bg-opacity-20 text-white'
                    : 'border-slate-600 hover:border-slate-500 text-slate-300',
                ]"
              >
                <p class="font-semibold">{{ option.name }}</p>
                <p class="text-sm"></p>
                <p class="text-xs mt-1 opacity-75">{{ option.path }}</p>
              </div>
              <div class="mt-4">
                <label class="text-white flex items-center gap-2">
                  <input
                    type="checkbox"
                    v-model="customPath"
                    class="rounded"
                  />
                  自定义路径
                </label>
                <input
                  v-if="customPath"
                  v-model="customInstallPath"
                  type="text"
                  placeholder="输入自定义安装路径"
                  class="w-full mt-2 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
                />
              </div>
            </div>
          </div>

          <!-- 第二步: 选择模型源 -->
          <div v-if="currentStep === 1" class="space-y-4">
            <h3 class="text-white font-semibold text-lg">选择模型源</h3>
            <div class="space-y-3">
              <label
                class="p-4 rounded-lg border-2 border-slate-600 hover:border-blue-600 cursor-pointer transition-colors flex items-start gap-3"
              >
                <input
                  type="radio"
                  v-model="modelSource"
                  value="local"
                  class="mt-1"
                />
                <div>
                  <p class="text-white font-semibold">本地模型</p>
                  <p class="text-sm text-slate-400">
                    在本地安装和管理大模型
                  </p>
                </div>
              </label>

              <label
                class="p-4 rounded-lg border-2 border-slate-600 hover:border-blue-600 cursor-pointer transition-colors flex items-start gap-3"
              >
                <input
                  type="radio"
                  v-model="modelSource"
                  value="remote"
                  class="mt-1"
                />
                <div>
                  <p class="text-white font-semibold">云端模型 (API)</p>
                  <p class="text-sm text-slate-400">
                    使用云端 API 服务（如 OpenAI、Claude 等）
                  </p>
                </div>
              </label>

              <label
                class="p-4 rounded-lg border-2 border-slate-600 hover:border-blue-600 cursor-pointer transition-colors flex items-start gap-3"
              >
                <input
                  type="radio"
                  v-model="modelSource"
                  value="both"
                  class="mt-1"
                />
                <div>
                  <p class="text-white font-semibold">混合模式</p>
                  <p class="text-sm text-slate-400">
                    同时支持本地和云端模型
                  </p>
                </div>
              </label>
            </div>
          </div>

          <!-- 第三步: 系统检查 -->
          <div v-if="currentStep === 2" class="space-y-4">
            <h3 class="text-white font-semibold text-lg">系统要求检查</h3>
            <div class="space-y-3">
              <div
                v-for="requirement in systemRequirements"
                :key="requirement.name"
                :class="[
                  'p-3 rounded-lg flex items-center gap-3',
                  requirement.met
                    ? 'bg-green-600 bg-opacity-20'
                    : 'bg-red-600 bg-opacity-20',
                ]"
              >
                <span v-if="requirement.met" class="text-green-400">✓</span>
                <span v-else class="text-red-400">✗</span>
                <p :class="requirement.met ? 'text-green-300' : 'text-red-300'">
                  {{ requirement.name }}: {{ requirement.value }}
                </p>
              </div>
            </div>
          </div>

          <!-- 第四步: 确认和安装 -->
          <div v-if="currentStep === 3" class="space-y-4">
            <h3 class="text-white font-semibold text-lg">安装摘要</h3>
            <div class="bg-slate-700 rounded-lg p-4 space-y-2">
              <p class="text-slate-300">
                <span class="text-slate-400">安装位置:</span>
                <span class="text-white">{{ selectedInstallPath }}</span>
              </p>
              <p class="text-slate-300">
                <span class="text-slate-400">模型源:</span>
                <span class="text-white">{{
                  modelSource === 'local'
                    ? '本地模型'
                    : modelSource === 'remote'
                      ? '云端模型'
                      : '混合模式'
                }}</span>
              </p>
            </div>

            <div v-if="isInstalling" class="space-y-2">
              <p class="text-white">安装进度: {{ installProgress }}%</p>
              <div class="w-full bg-slate-700 rounded-full h-2">
                <div
                  class="bg-blue-600 h-2 rounded-full transition-all"
                  :style="{ width: installProgress + '%' }"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <!-- 下一步/完成按钮 -->
        <div class="flex justify-between mt-8">
          <button
            v-if="currentStep > 0"
            @click="previousStep"
            class="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
          >
            上一步
          </button>
          <div v-else></div>

          <button
            v-if="currentStep < steps.length - 1"
            @click="nextStep"
            class="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            下一步
          </button>
          <button
            v-else
            @click="finishInstall"
            :disabled="isInstalling"
            class="px-6 py-2 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 text-white rounded-lg transition-colors"
          >
            {{ isInstalling ? '安装中...' : '完成并安装' }}
          </button>
        </div>
      </div>
    </div>

    <!-- 消息提示 -->
    <div
      v-if="message"
      :class="[
        'fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg text-white',
        messageType === 'success' ? 'bg-green-600' : 'bg-red-600',
      ]"
    >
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

const steps = ['选择位置', '模型源', '系统检查', '安装确认']
const currentStep = ref(0)

const selectedInstallPath = ref('C:\\OpenCLAW')
const customPath = ref(false)
const customInstallPath = ref('')
const modelSource = ref('both')

const installOptions = [
  { id: 1, name: 'C: 驱动器', path: 'C:\\OpenCLAW' },
  {
    id: 2,
    name: 'Program Files',
    path: 'C:\\Program Files\\OpenCLAW',
  },
  { id: 3, name: 'AppData', path: `${process.env.APPDATA}\\OpenCLAW` },
]

const systemRequirements = ref([
  { name: '操作系统', value: 'Windows 10+', met: true },
  { name: '内存', value: '8GB+', met: true },
  { name: '磁盘空间', value: '20GB+', met: true },
  { name: '网络连接', value: '已连接', met: true },
])

const isInstalling = ref(false)
const installProgress = ref(0)
const message = ref('')
const messageType = ref<'success' | 'error'>('success')

const nextStep = () => {
  if (currentStep.value < steps.length - 1) {
    currentStep.value++
  }
}

const previousStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

const finishInstall = async () => {
  isInstalling.value = true
  try {
    const path = customPath.value ? customInstallPath.value : selectedInstallPath.value
    const result = await (window as any).electron.openclaw.install({
      installPath: path,
      modelType: modelSource.value === 'local' ? 'local' : 'remote',
    })

    if (result.success) {
      message.value = '安装成功！'
      messageType.value = 'success'
      installProgress.value = 100

      // 等待2秒后返回主页
      setTimeout(() => {
        router.push('/home')
        appStore.initializeApp()
      }, 2000)
    } else {
      message.value = result.message
      messageType.value = 'error'
    }
  } catch (error) {
    message.value = '安装失败'
    messageType.value = 'error'
  } finally {
    isInstalling.value = false
  }
}
</script>
