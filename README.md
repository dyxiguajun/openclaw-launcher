<h1 align="center">OpenClaw Launcher</h1>

<p align="center">一个在 Windows 上查看和控制本机 OpenClaw 网关的桌面原型。</p>

<p align="center">
  <a href="https://github.com/dyxiguajun/openclaw-launcher/releases/tag/Beta">Beta 存档</a> ·
  <a href="https://github.com/openclaw/openclaw">OpenClaw 上游</a> ·
  <a href="package.json">开发脚本</a>
</p>

打开启动器，首页显示网关是否在运行、版本、端口和安装路径。界面还放了启动、停止、重启和打开 Control UI 的入口，平时只想看网关状态时可以从这里找。

## 这版源码

Beta 页面目前只有 GitHub 生成的源码压缩包。当前分支的 `package.json` 指向 `dist-electron/main/index.js`，桌面打包仍缺少从 TypeScript 生成这个入口的步骤。

| 要看什么 | 源码位置 |
| --- | --- |
| 网关状态、控制按钮和面板入口 | [首页](src/views/Home.vue) |
| 桌面窗口与本地命令 | [Electron 主进程](electron/main/) |
| 界面构建 | [Vite 配置](vite.config.ts) |

## 许可

本仓库中由 dyxiguajun 原创的启动器代码采用 [MIT + NO CLAUDE (MITNC-1.0)](LICENSE)。OpenClaw 上游和第三方依赖保留各自的许可。
