# OpenCLAW Launcher

一个专业的 Windows 桌面应用，用于快速部署、管理和启动 OpenCLAW。

## ✨ 功能特性

### 核心功能
- 🚀 **一键安装** - 智能向导式安装，自动检测系统环境
- 🎮 **管理 OpenCLAW** - 启动/停止、版本管理、卸载
- 🤖 **模型管理** - 支持本地模型和云端 API 模型
- ⚙️ **系统集成** - 开机启动、后台运行、自动启动
- 📦 **自动更新** - 检查并安装最新版本
- 💾 **系统还原点** - 创建和管理系统还原点
- 📊 **监控和统计** - 实时监控运行状态和资源使用

### API 管理
- OpenAI GPT-4 / ChatGPT
- Anthropic Claude
- LocalAI
- Ollama
- 自定义 API 端点

### 高级功能
- 🔧 **系统要求检查** - 自动检查硬件兼容性
- 🧹 **磁盘清理** - 清理缓存文件
- 📈 **使用统计** - 详细的 API 调用和性能统计
- 🌓 **深色主题** - 舒适的深色界面设计

## 🛠️ 技术栈

- **框架**: Electron + Vue 3 + TypeScript
- **UI 框架**: Tailwind CSS
- **状态管理**: Pinia
- **路由**: Vue Router
- **打包工具**: Vite + Electron Builder
- **系统信息**: systeminformation
- **HTTP 客户端**: axios

## 📋 系统要求

- Windows 10 或更高版本
- Node.js 16+
- npm 或 yarn
- 至少 8GB 内存
- 至少 20GB 磁盘空间

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
npm run dev:electron
```

### 构建 Windows 应用

```bash
npm run build:win
```

## 📁 项目结构

```
openclaw-launcher/
├── electron/           # Electron 后端
│   ├── main/          # 主进程
│   └── preload/       # 预加载脚本
├── src/               # Vue 前端
│   ├── views/         # 页面组件
│   ├── stores/        # 状态管理
│   ├── router/        # 路由配置
│   └── main.ts        # 应用入口
└── index.html         # HTML 模板
```

## 🔐 权限管理

应用需要以下权限：
- 读写文件系统权限
- 网络访问权限
- 进程管理权限
- Windows 系统权限

## 📄 许可证

MIT License

## 🙏 贡献

欢迎提交 Pull Request 和问题报告！
