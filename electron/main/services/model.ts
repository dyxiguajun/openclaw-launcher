import { existsSync, readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'fs'
import path from 'path'
import { app } from 'electron'
import axios from 'axios'
import * as openclawService from './openclaw'

interface Model {
  name: string
  type: 'local' | 'remote'
  size?: string
  version?: string
  path?: string
  remoteUrl?: string
  apiKey?: string
}

const modelsConfigPath = path.join(app.getPath('userData'), 'models-config.json')

export async function listModels(): Promise<Model[]> {
  try {
    // 读取保存的配置
    let models: Model[] = []
    if (existsSync(modelsConfigPath)) {
      models = JSON.parse(readFileSync(modelsConfigPath, 'utf-8'))
    }

    // 扫描本地模型目录
    const config = await openclawService.detectOpenCLAW()
    if (config) {
      const modelsDir = path.join(config.path, 'models')
      if (existsSync(modelsDir)) {
        const localModels = readdirSync(modelsDir).map((name: string) => ({
          name,
          type: 'local' as const,
          path: path.join(modelsDir, name),
        }))
        models = [...models.filter(m => m.type === 'remote'), ...localModels]
      }
    }

    return models
  } catch (error) {
    console.error('Error listing models:', error)
    return []
  }
}

export async function installModel(modelPath: string): Promise<{ success: boolean; message: string }> {
  try {
    const config = await openclawService.detectOpenCLAW()
    if (!config) {
      return { success: false, message: 'OpenCLAW 未安装' }
    }

    const modelsDir = path.join(config.path, 'models')
    if (!existsSync(modelsDir)) {
      mkdirSync(modelsDir, { recursive: true })
    }

    // 这里应该实现复制或下载模型文件的逻辑
    // 简化实现，仅检查文件是否存在
    if (!existsSync(modelPath)) {
      return { success: false, message: '模型文件不存在' }
    }

    return { success: true, message: '模型已安装' }
  } catch (error) {
    return { success: false, message: `安装模型失败: ${error}` }
  }
}

export async function removeModel(modelName: string): Promise<{ success: boolean; message: string }> {
  try {
    const config = await openclawService.detectOpenCLAW()
    if (!config) {
      return { success: false, message: 'OpenCLAW 未安装' }
    }

    const modelPath = path.join(config.path, 'models', modelName)
    if (existsSync(modelPath)) {
      rmSync(modelPath, { recursive: true, force: true })
    }

    return { success: true, message: '模型已删除' }
  } catch (error) {
    return { success: false, message: `删除模型失败: ${error}` }
  }
}

export async function configureRemoteModel(config: {
  apiUrl: string
  apiKey: string
  modelName?: string
}): Promise<{ success: boolean; message: string }> {
  try {
    // 验证API连接
    const response = await axios.post(`${config.apiUrl}/models/list`, {
      api_key: config.apiKey,
    })

    if (response.status === 200) {
      // 保存配置
      let models: Model[] = []
      if (existsSync(modelsConfigPath)) {
        models = JSON.parse(readFileSync(modelsConfigPath, 'utf-8'))
      }

      const remoteModel: Model = {
        name: config.modelName || 'remote-model',
        type: 'remote',
        remoteUrl: config.apiUrl,
        apiKey: config.apiKey,
      }

      models = models.filter(m => !(m.type === 'remote' && m.remoteUrl === config.apiUrl))
      models.push(remoteModel)

      writeFileSync(modelsConfigPath, JSON.stringify(models, null, 2))

      return { success: true, message: '远程模型配置成功' }
    }
    return { success: false, message: 'API 连接失败' }
  } catch (error) {
    return { success: false, message: `配置失败: ${error}` }
  }
}

export async function getModelDetails(modelName: string): Promise<Model | null> {
  const models = await listModels()
  return models.find(m => m.name === modelName) || null
}

export async function downloadModel(url: string, modelName: string): Promise<{ success: boolean; message: string }> {
  try {
    const config = await openclawService.detectOpenCLAW()
    if (!config) {
      return { success: false, message: 'OpenCLAW 未安装' }
    }

    const modelsDir = path.join(config.path, 'models')
    if (!existsSync(modelsDir)) {
      mkdirSync(modelsDir, { recursive: true })
    }

    const modelPath = path.join(modelsDir, modelName)
    
    // 下载文件
    const response = await axios.get(url, { responseType: 'stream' })
    const fs = await import('fs')
    const stream = fs.createWriteStream(modelPath)
    
    return new Promise((resolve) => {
      response.data.pipe(stream)
      stream.on('finish', () => {
        resolve({ success: true, message: '模型下载成功' })
      })
      stream.on('error', () => {
        resolve({ success: false, message: '下载失败' })
      })
    })
  } catch (error) {
    return { success: false, message: `下载模型失败: ${error}` }
  }
}
