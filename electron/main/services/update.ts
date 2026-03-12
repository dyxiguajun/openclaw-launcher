import axios from 'axios'
import { execSync } from 'child_process'
import { readFileSync } from 'fs'
import path from 'path'
import { app } from 'electron'

interface UpdateInfo {
  version: string
  releaseDate: string
  changelog: string
  downloadUrl: string
  releaseNotes: string
}

export async function checkForUpdates(): Promise<UpdateInfo | null> {
  try {
    // 从 GitHub API 获取最新版本信息
    const response = await axios.get(
      'https://api.github.com/repos/dyxiguajun/openclaw-launcher/releases/latest'
    )

    if (response.status === 200) {
      const release = response.data
      const currentVersion = getCurrentVersion()
      const latestVersion = release.tag_name.replace('v', '')

      if (compareVersions(latestVersion, currentVersion) > 0) {
        return {
          version: latestVersion,
          releaseDate: release.published_at,
          changelog: release.body,
          downloadUrl: release.assets[0]?.browser_download_url || '',
          releaseNotes: release.body,
        }
      }
    }

    return null
  } catch (error) {
    console.error('Error checking for updates:', error)
    return null
  }
}

export async function downloadUpdate(): Promise<{ success: boolean; message: string; filePath?: string }> {
  try {
    const updateInfo = await checkForUpdates()
    if (!updateInfo) {
      return { success: false, message: '已是最新版本' }
    }

    const tempDir = path.join(app.getPath('temp'), 'openclaw-launcher-update')
    const filePath = path.join(tempDir, 'openclaw-launcher-latest.exe')

    // 下载文件
    const response = await axios.get(updateInfo.downloadUrl, { responseType: 'stream' })
    const fs = require('fs')
    
    if (!require('fs').existsSync(tempDir)) {
      require('fs').mkdirSync(tempDir, { recursive: true })
    }

    const stream = fs.createWriteStream(filePath)

    return new Promise((resolve) => {
      response.data.pipe(stream)
      stream.on('finish', () => {
        resolve({
          success: true,
          message: '更新已下载',
          filePath,
        })
      })
      stream.on('error', () => {
        resolve({ success: false, message: '下载失败' })
      })
    })
  } catch (error) {
    return { success: false, message: `下载更新失败: ${error}` }
  }
}

export async function installUpdate(): Promise<{ success: boolean; message: string }> {
  try {
    const updateInfo = await checkForUpdates()
    if (!updateInfo) {
      return { success: false, message: '已是最新版本' }
    }

    const tempDir = path.join(app.getPath('temp'), 'openclaw-launcher-update')
    const filePath = path.join(tempDir, 'openclaw-launcher-latest.exe')

    if (!require('fs').existsSync(filePath)) {
      return { success: false, message: '更新文件不存在，请重新下载' }
    }

    // 启动安装程序
    const { spawn } = require('child_process')
    spawn(filePath, [], { detached: true })

    return { success: true, message: '正在安装更新，请稍候...' }
  } catch (error) {
    return { success: false, message: `安装更新失败: ${error}` }
  }
}

export async function autoUpdateCheck(): Promise<UpdateInfo | null> {
  // 仅在启动时检查一次
  return await checkForUpdates()
}

// 辅助函数
function getCurrentVersion(): string {
  try {
    const packageJsonPath = path.join(__dirname, '../../package.json')
    const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf-8'))
    return packageJson.version
  } catch {
    return '1.0.0'
  }
}

function compareVersions(v1: string, v2: string): number {
  const parts1 = v1.split('.').map(Number)
  const parts2 = v2.split('.').map(Number)

  for (let i = 0; i < Math.max(parts1.length, parts2.length); i++) {
    const part1 = parts1[i] || 0
    const part2 = parts2[i] || 0
    if (part1 > part2) return 1
    if (part1 < part2) return -1
  }

  return 0
}

export async function getVersionHistory(): Promise<
  Array<{ version: string; releaseDate: string; notes: string }>
> {
  try {
    const response = await axios.get(
      'https://api.github.com/repos/dyxiguajun/openclaw-launcher/releases?per_page=10'
    )

    if (response.status === 200) {
      return response.data.map((release: any) => ({
        version: release.tag_name.replace('v', ''),
        releaseDate: release.published_at,
        notes: release.body,
      }))
    }

    return []
  } catch (error) {
    console.error('Error getting version history:', error)
    return []
  }
}
