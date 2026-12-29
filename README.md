<h1 align="center">OpenClaw Launcher</h1>

<p align="center">Windows 上的本机 OpenClaw 网关控制原型。</p>

<p align="center">
  <a href="electron/main/index.ts"><img src="https://img.shields.io/badge/Electron-254E62?style=flat&amp;logo=electron&amp;logoColor=white" alt="Electron"></a>
  <a href="src/views/Home.vue"><img src="https://img.shields.io/badge/Vue%203-287954?style=flat&amp;logo=vuedotjs&amp;logoColor=white" alt="Vue 3"></a>
  <a href="src/stores/app.ts"><img src="https://img.shields.io/badge/TypeScript-245D9C?style=flat&amp;logo=typescript&amp;logoColor=white" alt="TypeScript"></a>
  <a href="vite.config.ts"><img src="https://img.shields.io/badge/Vite-5E49B4?style=flat&amp;logo=vite&amp;logoColor=white" alt="Vite"></a>
</p>

<p align="center">
  <a href="https://github.com/dyxiguajun/openclaw-launcher/releases/tag/Beta">Beta 存档</a> ·
  <a href="https://github.com/openclaw/openclaw">OpenClaw 上游</a> ·
  <a href="package.json">开发脚本</a> ·
  <a href="#技术栈与源码">技术栈与源码</a>
</p>

> **已停止维护 · 2026 年 12 月 29 日**
>
> 本项目不再发布功能、兼容性或安全更新。仓库保持可写，保留源码和历史记录。停更范围仅限本启动器。

<p align="center">
  <img src="docs/images/launcher.png" width="840" alt="启动器末版首页，显示示例网关进程、端口、停止提示与磁盘信息">
  <br><sub>最后维护版的 Vue 渲染截图。使用模拟安装路径、运行状态和系统信息，未连接真实网关。</sub>
</p>

首页显示安装目录、版本提示和进程状态。「Control UI」按配置中的端口打开本机地址，没有配置时使用 `18789`。界面不探测实际监听端口。自动发现安装目录时，启动器从 `version.txt` 读取版本，缺少该文件就显示默认值 `1.0.0`。

## 这版源码

**Beta 是旧版源码存档，没有 Windows 安装包。** 本分支沿用 `main` 的 Windows 状态检测逻辑。每次刷新只读取一次进程列表，按完整的 `openclaw.exe` 映像名匹配，不区分大小写。它不检查网关端口是否可访问，也不能识别只以 `python.exe` 运行的 `run.py`。

启动时优先运行 `bin/openclaw.exe`，找不到时尝试用 Python 运行 `run.py`。只有 Python 进程时，状态栏可能仍显示「已停止」。

**确认停止后，启动器会尝试强制结束所有同名的 `openclaw.exe` 进程**，不按安装目录区分，也不会结束 `python.exe`。请先保存任务。停止命令失败时界面仍可能显示请求已发送，请刷新并核对进程。

最后维护版修复了界面构建和系统信息显示，移除了未接通的重启、日志和终端按钮，并把更新入口改为停更说明。

[Vite 配置](vite.config.ts) 使用相对资源路径。`npm run dev` 只启动 Vite 界面。当前构建脚本生成 `dist-renderer/`，没有生成 `package.json` 指定的 `dist-electron/main/index.js`。此外，[窗口入口](electron/main/index.ts)仍把预加载路径指向 `../preload/index.ts`，需要编译预加载脚本并对齐运行路径。刚克隆仓库后，直接运行 `npm run build:win` 还不能生成可用的桌面程序。

用 Node.js 22.13 或更新版本在仓库根目录运行状态检测测试。测试使用模拟进程列表，不启动 Electron，也不操作本机网关。

```sh
node --experimental-vm-modules --test tests/openclaw-status.test.mjs
```

## 技术栈与源码

| 功能 | 实现 |
| --- | --- |
| 桌面端 | [Electron 主进程](electron/main/) 的[入口](electron/main/index.ts)创建窗口，[预加载脚本](electron/preload/index.ts) 暴露受限的本地接口。 |
| 界面 | [Vue 3 首页](src/views/Home.vue) 展示数据，[Pinia](src/stores/app.ts) 维护网关状态。 |
| Windows 进程识别 | [网关服务](electron/main/services/openclaw.ts) · [离线测试](tests/openclaw-status.test.mjs) |
| 仅验证渲染端 | 在仓库根目录运行 `npm ci --legacy-peer-deps --ignore-scripts`，再运行 `npx --no-install vite build`。 |

## 许可

本仓库中由 dyxiguajun 原创的启动器代码采用 [MIT + NO CLAUDE (MITNC-1.0)](LICENSE)。OpenClaw 上游和第三方依赖保留各自的许可。
