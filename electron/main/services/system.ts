import { execSync } from 'child_process'
import { existsSync, mkdirSync, writeFileSync, readFileSync, readdirSync } from 'fs'
import path from 'path'
import { app } from 'electron'
import si from 'systeminformation'

interface SystemInfo {
  platform: string
  arch: string
  totalMemory: number
  freeMemory: number
  cpuCount: number
  diskSpace: {
    total: number
    used: number
    available: number
  }
}

interface RestorePoint {
  name: string
  timestamp: string
  description?: string
}

const restorePointsPath = path.join(app.getPath('userData'), 'restore-points')

export async function getSystemInfo(): Promise<SystemInfo> {
  try {
    const osInfo = await si.osInfo()
    const memInfo = await si.mem()
    const cpuInfo = await si.cpu()
    const fsSize = await si.fsSize()

    return {
      platform: osInfo.platform,
      arch: osInfo.arch,
      totalMemory: memInfo.total,
      freeMemory: memInfo.available,
      cpuCount: cpuInfo.cores,
      diskSpace: {
        total: fsSize[0]?.size || 0,
        used: fsSize[0]?.used || 0,
        available: fsSize[0]?.available || 0,
      },
    }
  } catch (error) {
    console.error('Error getting system info:', error)
    return {
      platform: process.platform,
      arch: process.arch,
      totalMemory: 0,
      freeMemory: 0,
      cpuCount: 1,
      diskSpace: { total: 0, used: 0, available: 0 },
    }
  }
}

export async function createRestorePoint(name: string): Promise<{ success: boolean; message: string }> {
  try {
    if (!existsSync(restorePointsPath)) {
      mkdirSync(restorePointsPath, { recursive: true })
    }

    const timestamp = new Date().toISOString()
    const restorePoint: RestorePoint = {
      name,
      timestamp,
      description: `自动还原点 - ${new Date().toLocaleString()}`,
    }

    const pointPath = path.join(restorePointsPath, `${name}-${Date.now()}.json`)
    writeFileSync(pointPath, JSON.stringify(restorePoint, null, 2))

    // 在 Windows 上创建系统还原点
    if (process.platform === 'win32') {
      try {
        execSync(
          `powershell -Command "Checkpoint-Computer -Description '${name}' -RestorePointType 'MODIFY_SETTINGS'"`,
          { stdio: 'ignore' }
        )
      } catch {
        // 可能需要管理员权限
      }
    }

    return { success: true, message: '还原点已创建' }
  } catch (error) {
    return { success: false, message: `创建还原点失败: ${error}` }
  }
}

export async function listRestorePoints(): Promise<RestorePoint[]> {
  try {
    if (!existsSync(restorePointsPath)) {
      return []
    }

    const files = readdirSync(restorePointsPath)
    const points = files
      .filter(f => f.endsWith('.json'))
      .map(f => {
        try {
          return JSON.parse(readFileSync(path.join(restorePointsPath, f), 'utf-8'))
        } catch {
          return null
        }
      })
      .filter((p): p is RestorePoint => p !== null)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

    return points
  } catch (error) {
    console.error('Error listing restore points:', error)
    return []
  }
}

export async function restoreSystemPoint(pointName: string): Promise<{ success: boolean; message: string }> {
  try {
    if (process.platform === 'win32') {
      const psCommand = `powershell -Command "Get-ComputerRestorePoint | Where-Object {$_.Description -like '*${pointName}*'} | Restore-Computer -Confirm:$false"`
      execSync(psCommand)
      return { success: true, message: '系统已还原，请重启' }
    }
    return { success: false, message: '仅支持 Windows 系统' }
  } catch (error) {
    return { success: false, message: `还原失败: ${error}` }
  }
}

export async function cleanupDiskSpace(): Promise<{ success: boolean; freed: number }> {
  try {
    // 删除缓存文件
    const cacheDir = path.join(app.getPath('userData'), 'cache')
    if (existsSync(cacheDir)) {
      const fs = require('fs')
      fs.rmSync(cacheDir, { recursive: true, force: true })
    }
    return { success: true, freed: 0 }
  } catch (error) {
    return { success: false, freed: 0 }
  }
}

export async function checkSystemRequirements(): Promise<{ 
  sufficient: boolean
  details: string[] 
}> {
  try {
    const info = await getSystemInfo()
    const details: string[] = []

    // 检查内存 (至少需要 4GB)
    if (info.totalMemory < 4 * 1024 * 1024 * 1024) {
      details.push('内存不足，建议至少 4GB')
    }

    // 检查磁盘空间 (至少需要 10GB)
    if ((info.diskSpace.available || 0) < 10 * 1024 * 1024 * 1024) {
      details.push('磁盘空间不足，建议至少 10GB')
    }

    // 检查 CPU
    if (info.cpuCount < 2) {
      details.push('CPU 核心数较少，运行可能较慢')
    }

    return {
      sufficient: details.length === 0,
      details,
    }
  } catch (error) {
    return { sufficient: false, details: ['检查系统要求失败'] }
  }
}
