// Node >= 22.13: node --experimental-vm-modules --test tests/openclaw-status.test.mjs
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { win32 } from 'node:path'
import test from 'node:test'
import { createContext, SourceTextModule, SyntheticModule } from 'node:vm'

const source = readFileSync(new URL('../electron/main/services/openclaw.ts', import.meta.url), 'utf8')

// Exercise the service without loading Electron, touching user data or running tasklist.
async function getStatusWith(...processLists) {
  const commands = []
  const context = createContext({ process: { platform: 'win32', env: {} } })
  const service = new SourceTextModule(stripTypeScriptTypes(source), { context })
  const modules = {
    path: { default: win32 },
    electron: { app: { getPath: () => 'C:\\test-data' } },
    axios: { default: {} },
    fs: {
      existsSync: path => ['C:\\test-data\\openclaw-config.json', 'C:\\test-app'].includes(path),
      readFileSync: () => JSON.stringify({ path: 'C:\\test-app', version: '1.0', installed: true, running: false }),
      writeFileSync: undefined, rmSync: undefined,
    },
    child_process: {
      spawn: undefined,
      execSync: command => {
        commands.push(command)
        return processLists.shift() ?? ''
      },
    },
  }
  await service.link(name => new SyntheticModule(Object.keys(modules[name]), function () {
    for (const [key, value] of Object.entries(modules[name])) this.setExport(key, value)
  }, { context }))
  await service.evaluate()
  const result = await service.namespace.getStatus()
  return { ...result, commands }
}

test('Windows status matches the gateway image regardless of case', async () => {
  const result = await getStatusWith('Image Name                  PID\r\nOpenClaw.EXE               1234 Console\r\n')
  assert.equal(result.config.running, true)
})

test('Windows status ignores similarly named processes', async () => {
  const result = await getStatusWith('my-openclaw.exe            1234 Console\r\nopenclaw.exe.bak           5678 Console\r\n')
  assert.equal(result.config.running, false)
})

test('one status refresh returns one consistent process snapshot', async () => {
  const result = await getStatusWith('openclaw.exe               1234 Console\r\n', '')
  assert.equal(result.config.running, true)
  assert.equal(result.running, result.config.running)
  assert.deepEqual(result.commands, ['tasklist'])
})
