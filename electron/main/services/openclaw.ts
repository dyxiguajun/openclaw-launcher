import { execSync, spawn } from 'child_process'
import { existsSync, writeFileSync, readFileSync, rmSync } from 'fs'
import path from 'path'
import { app } from 'electron'
import axios from 'axios'

interface OpenCLAWConfig {
  path: string
  version: string
  installed: boolean
  running: boolean
}

const configPath = path.join(app.getPath('userData'), 'openclaw-config.json')

export async function detectOpenCLAW(): Promise<OpenCLAWConfig | null> {
  try {
    // 首先检查保存的配置
    if (existsSync(configPath)) {
      const config = JSON.parse(readFileSync(configPath, 'utf-8'))
      if (existsSync(config.path)) {
        return {
          ...config,
          running: await checkIfRunning(config.path),
        }
      }
    }

    // 检查常见安装位置
    const commonPaths = [
      'C:\\openclaw',
      'C:\\Program Files\\OpenCLAW',
      'C:\\Program Files (x86)\\OpenCLAW',
      path.join(process.env.APPDATA || '', 'openclaw'),
    ]

    for (const checkPath of commonPaths) {
      if (existsSync(path.join(checkPath, 'bin', 'openclaw.exe')) || 
          existsSync(path.join(checkPath, 'run.py'))) {
        const config: OpenCLAWConfig = {
          path: checkPath,
          version: await getVersion(checkPath),
          installed: true,
          running: await checkIfRunning(checkPath),
        }
        saveConfig(config)
        return config
      }
    }

    return null
  } catch (error) {
    console.error('Error detecting OpenCLAW:', error)
    return null
  }
}

interface InstallOptions {
  installPath: string
  modelType: 'local' | 'remote'
  remoteUrl?: string
}

export async function installOpenCLAW(options: InstallOptions): Promise<{ success: boolean; message: string }> {
  try {
    // 下载 OpenCLAW
    const downloadUrl = 'https://github.com/OpenCLAW/openclaw/releases/download/latest/openclaw.zip'
    const zipPath = path.join(options.installPath, 'openclaw.zip')

    await downloadFile(downloadUrl, zipPath)
    
    // 解压
    await extractZip(zipPath, options.installPath)

    // 保存配置
    const config: OpenCLAWConfig = {
      path: options.installPath,
      version: await getVersion(options.installPath),
      installed: true,
      running: false,
    }
    saveConfig(config)

    return { success: true, message: '安装成功' }
  } catch (error) {
    return { success: false, message: `安装失败: ${error}` }
  }
}

export async function startOpenCLAW(): Promise<{ success: boolean; message: string }> {
  try {
    const config = await detectOpenCLAW()
    if (!config) {
      return { success: false, message: 'OpenCLAW 未安装' }
    }

    // 启动 OpenCLAW
    const binPath = path.join(config.path, 'bin', 'openclaw.exe')
    const runPyPath = path.join(config.path, 'run.py')

    if (existsSync(binPath)) {
      spawn(binPath, [], { detached: true })
    } else if (existsSync(runPyPath)) {
      spawn('python', [runPyPath], { cwd: config.path, detached: true })
    } else {
      return { success: false, message: '找不到启动文件' }
    }

    return { success: true, message: 'OpenCLAW 已启动' }
  } catch (error) {
    return { success: false, message: `启动失败: ${error}` }
  }
}

export async function stopOpenCLAW(): Promise<{ success: boolean; message: string }> {
  try {
    // 尝试杀死进程
    try {
      if (process.platform === 'win32') {
        execSync('taskkill /IM openclaw.exe /F', { stdio: 'ignore' })
      } else {
        execSync('pkill -f openclaw', { stdio: 'ignore' })
      }
    } catch {
      // 进程可能不存在
    }

    return { success: true, message: 'OpenCLAW 已停止' }
  } catch (error) {
    return { success: false, message: `停止失败: ${error}` }
  }
}

export async function getStatus(): Promise<{ running: boolean; config: OpenCLAWConfig | null }> {
  const config = await detectOpenCLAW()
  return { running: config?.running ?? false, config }
}

export async function uninstallOpenCLAW(): Promise<{ success: boolean; message: string }> {
  try {
    await stopOpenCLAW()
    const config = await detectOpenCLAW()
    if (config) {
      // 删除配置
      if (existsSync(configPath)) {
        rmSync(configPath, { force: true })
      }
      return { success: true, message: '已卸载 OpenCLAW' }
    }
    return { success: false, message: 'OpenCLAW 未找到' }
  } catch (error) {
    return { success: false, message: `卸载失败: ${error}` }
  }
}

// 辅助函数
async function checkIfRunning(installPath: string): Promise<boolean> {
  try {
    if (process.platform === 'win32') {
      const output = execSync('tasklist').toString()
      // tasklist 的前两列是映像名称与 PID，Windows 文件名不区分大小写。
      return /^[ \t]*openclaw\.exe[ \t]+\d+\b/im.test(output)
    } else {
      const output = execSync('ps aux').toString()
      return output.includes('openclaw')
    }
  } catch {
    return false
  }
}

async function getVersion(installPath: string): Promise<string> {
  try {
    const versionFile = path.join(installPath, 'version.txt')
    if (existsSync(versionFile)) {
      return readFileSync(versionFile, 'utf-8').trim()
    }
    return '1.0.0'
  } catch {
    return 'unknown'
  }
}

function saveConfig(config: OpenCLAWConfig) {
  writeFileSync(configPath, JSON.stringify(config, null, 2))
}

async function downloadFile(url: string, filePath: string): Promise<void> {
  const response = await axios.get(url, { responseType: 'stream' })
  const fs = await import('fs')
  return new Promise((resolve, reject) => {
    const stream = fs.createWriteStream(filePath)
    response.data.pipe(stream)
    stream.on('finish', resolve)
    stream.on('error', reject)
  })
}

async function extractZip(zipPath: string, extractPath: string): Promise<void> {
  const extract = require('extract-zip')
  await extract(zipPath, { dir: extractPath })
}
