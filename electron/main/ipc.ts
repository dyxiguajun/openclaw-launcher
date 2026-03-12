import { ipcMain, shell, dialog, IpcMainInvokeEvent } from 'electron'
import * as openclawService from './services/openclaw'
import * as modelService from './services/model'
import * as systemService from './services/system'
import * as updateService from './services/update'

interface InstallOptions {
  installPath: string
  modelType: 'local' | 'remote'
  remoteUrl?: string
}

export function registerHandlers() {
  // OpenCLAW服务
  ipcMain.handle('openclaw:detect', async () => {
    return await openclawService.detectOpenCLAW()
  })

  ipcMain.handle('openclaw:install', async (_event: IpcMainInvokeEvent, options: InstallOptions) => {
    return await openclawService.installOpenCLAW(options)
  })

  ipcMain.handle('openclaw:start', async () => {
    return await openclawService.startOpenCLAW()
  })

  ipcMain.handle('openclaw:stop', async () => {
    return await openclawService.stopOpenCLAW()
  })

  ipcMain.handle('openclaw:status', async () => {
    return await openclawService.getStatus()
  })

  ipcMain.handle('openclaw:uninstall', async () => {
    return await openclawService.uninstallOpenCLAW()
  })

  ipcMain.handle('openclaw:locate', async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openDirectory'],
      title: '选择 OpenCLAW 目录',
    })
    return result.filePaths[0] || null
  })

  // 模型服务
  ipcMain.handle('model:list', async () => {
    return await modelService.listModels()
  })

  ipcMain.handle('model:install', async (_event: IpcMainInvokeEvent, modelPath: string) => {
    return await modelService.installModel(modelPath)
  })

  ipcMain.handle('model:remove', async (_event: IpcMainInvokeEvent, modelName: string) => {
    return await modelService.removeModel(modelName)
  })

  ipcMain.handle('model:configure-remote', async (_event: IpcMainInvokeEvent, config: any) => {
    return await modelService.configureRemoteModel(config)
  })

  // 系统服务
  ipcMain.handle('system:info', async () => {
    return await systemService.getSystemInfo()
  })

  ipcMain.handle('system:create-restore-point', async (_event: IpcMainInvokeEvent, name: string) => {
    return await systemService.createRestorePoint(name)
  })

  ipcMain.handle('system:list-restore-points', async () => {
    return await systemService.listRestorePoints()
  })

  // 更新服务
  ipcMain.handle('update:check', async () => {
    return await updateService.checkForUpdates()
  })

  ipcMain.handle('update:download', async () => {
    return await updateService.downloadUpdate()
  })

  ipcMain.handle('update:install', async () => {
    return await updateService.installUpdate()
  })

  // 工具
  ipcMain.handle('util:open-url', async (_event: IpcMainInvokeEvent, url: string) => {
    await shell.openExternal(url)
  })

  ipcMain.handle('util:open-folder', async (_event: IpcMainInvokeEvent, folderPath: string) => {
    await shell.openPath(folderPath)
  })

  ipcMain.handle('util:show-message', async (_event: IpcMainInvokeEvent, options: any) => {
    return await dialog.showMessageBox(options)
  })
}
