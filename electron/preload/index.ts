import { contextBridge, ipcRenderer } from 'electron'

const api = {
  // OpenCLAW 相关
  openclaw: {
    detect: () => ipcRenderer.invoke('openclaw:detect'),
    install: (options: any) => ipcRenderer.invoke('openclaw:install', options),
    start: () => ipcRenderer.invoke('openclaw:start'),
    stop: () => ipcRenderer.invoke('openclaw:stop'),
    status: () => ipcRenderer.invoke('openclaw:status'),
    uninstall: () => ipcRenderer.invoke('openclaw:uninstall'),
    locate: () => ipcRenderer.invoke('openclaw:locate'),
  },
  
  // 模型相关
  model: {
    list: () => ipcRenderer.invoke('model:list'),
    install: (modelPath: string) => ipcRenderer.invoke('model:install', modelPath),
    remove: (modelName: string) => ipcRenderer.invoke('model:remove', modelName),
    configureRemote: (config: any) => ipcRenderer.invoke('model:configure-remote', config),
  },
  
  // 系统相关
  system: {
    info: () => ipcRenderer.invoke('system:info'),
    createRestorePoint: (name: string) => ipcRenderer.invoke('system:create-restore-point', name),
    listRestorePoints: () => ipcRenderer.invoke('system:list-restore-points'),
  },
  
  // 更新相关
  update: {
    check: () => ipcRenderer.invoke('update:check'),
    download: () => ipcRenderer.invoke('update:download'),
    install: () => ipcRenderer.invoke('update:install'),
  },
  
  // 工具
  util: {
    openUrl: (url: string) => ipcRenderer.invoke('util:open-url', url),
    openFolder: (folderPath: string) => ipcRenderer.invoke('util:open-folder', folderPath),
    showMessage: (options: any) => ipcRenderer.invoke('util:show-message', options),
  },
}

contextBridge.exposeInMainWorld('electron', api)

export type ElectronAPI = typeof api
