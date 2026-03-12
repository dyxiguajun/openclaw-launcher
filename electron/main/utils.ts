import path from 'path'
import { app } from 'electron'
import isDev from 'electron-is-dev'

export { isDev }

export function getDataPath() {
  return path.join(app.getPath('userData'), 'openclaw-launcher')
}

export function getLogsPath() {
  return path.join(getDataPath(), 'logs')
}

export function getConfigPath() {
  return path.join(getDataPath(), 'config')
}
