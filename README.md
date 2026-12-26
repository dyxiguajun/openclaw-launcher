<h1 align="center">OpenClaw Launcher</h1>

<p align="center">一个在 Windows 上查看和控制本机 OpenClaw 网关的桌面原型。</p>

<p align="center">
  <a href="https://github.com/dyxiguajun/openclaw-launcher/releases/tag/Beta">Beta 存档</a> ·
  <a href="https://github.com/openclaw/openclaw">OpenClaw 上游</a> ·
  <a href="package.json">开发脚本</a>
</p>

检测到本机安装后，首页显示运行状态、版本、端口和安装路径。Control UI 打开本机地址，未指定端口时使用 `18789`。

## 这版源码

**Beta 是旧版源码存档，没有 Windows 安装包。** 当前 `main` 分支已更新 Windows 状态检测：每次刷新只读取一次进程列表，按完整的 `openclaw.exe` 映像名匹配，不区分大小写。它不检查网关端口是否可访问，也不能识别只以 `python.exe` 运行的 `run.py`。

首页的启动和停止操作已接到主进程。**停止会尝试强制结束所有同名的 `openclaw.exe` 进程**，不按安装目录区分。重启按钮还没有对应的 Electron 接口。

`npm run dev` 只启动 Vite 界面。当前构建脚本生成 `dist-renderer/`，仍缺少将 Electron 主进程编译到 `dist-electron/main/index.js` 的步骤。刚克隆仓库后，直接运行 `npm run build:win` 还不能生成可用的桌面程序。

| 要看什么 | 源码位置 |
| --- | --- |
| 网关状态、控制按钮和面板入口 | [首页](src/views/Home.vue) |
| 桌面窗口与本地命令 | [Electron 主进程](electron/main/) |
| Windows 进程识别 | [网关服务](electron/main/services/openclaw.ts) · [回归测试](tests/openclaw-status.test.mjs) |
| 界面构建 | [Vite 配置](vite.config.ts) |

用 Node.js 22.13 或更新版本在仓库根目录运行状态检测测试。测试使用模拟进程列表，不启动 Electron，也不操作本机网关。

```sh
node --experimental-vm-modules --test tests/openclaw-status.test.mjs
```

## 许可

本仓库中由 dyxiguajun 原创的启动器代码采用 [MIT + NO CLAUDE (MITNC-1.0)](LICENSE)。OpenClaw 上游和第三方依赖保留各自的许可。
