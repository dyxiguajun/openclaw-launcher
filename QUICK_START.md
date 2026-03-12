# OpenCLAW Launcher - 快速启动指南

## 📋 项目已完成的工作

本项目已为您完整构建了一个专业级的 Windows 桌面应用框架，包含以下内容：

### ✅ 已实现的功能模块

#### 1. **Electron 主进程** (`electron/main/`)
- ✓ 应用主窗口管理和菜单系统
- ✓ IPC 通信处理层
- ✓ OpenCLAW 服务（检测、安装、启动、停止、卸载）
- ✓ 模型管理服务（本地模型、远程 API）
- ✓ 系统服务（系统信息、还原点、磁盘清理）
- ✓ 自动更新服务

#### 2. **Vue 3 前端** (`src/`)
- ✓ 完整的应用布局和导航
- ✓ 主页 - 显示状态、启动/停止控制
- ✓ 安装向导 - 4 步安装流程
- ✓ 模型管理 - 本地模型、云端 API、推荐模型
- ✓ 设置页面 - 系统设置、高级选项、还原点管理
- ✓ API 管理 - OpenAI、Claude、LocalAI、Ollama 集成

#### 3. **配置和构建**
- ✓ Vite 构建配置
- ✓ TypeScript 完整配置
- ✓ Tailwind CSS 样式框架
- ✓ 自动化的 Electron 打包配置

### 🎯 核心特性

#### 系统管理
- 自动检测 Windows 系统上已安装的 OpenCLAW
- 一键启动/停止 OpenCLAW
- 版本管理和自动更新
- 系统还原点管理

#### 模型管理
- 本地大模型安装和管理
- 云端 API 配置（OpenAI、Claude、LocalAI、Ollama）
- 模型库和推荐模型下载
- API 连接测试和统计

#### API 管理
- 支持多个 API 端点
- API 调用统计和监控
- 快速配置常见服务的模板
- API 额度管理（如适用）

#### 系统集成
- 后台运行模式
- 开机自启动选项
- 日志管理和系统诊断
- 磁盘空间清理工具

## 🚀 启动项目

### 1. 安装依赖
```bash
npm install
```

这将安装所有必要的依赖包：
- electron: 应用框架
- vue, vue-router: 前端框架
- pinia: 状态管理
- tailwindcss: 样式框架
- vite: 构建工具
- typescript: 类型检查
- axios: HTTP 请求
- systeminformation: 系统信息

### 2. 开发模式运行

**方式1 - 使用 Electron Forge（推荐）:**
```bash
npm run dev
```

**方式2 - 手动启动:**

终端1 - 启动 Vite 开发服务器：
```bash
npm run dev
```

终端2 - 启动 Electron：
```bash
npm run dev:electron
```

应用应该会打开一个窗口，显示 OpenCLAW Launcher。

### 3. 构建为 Windows 应用

```bash
npm run build:win
```

这会生成：
- `dist/OpenCLAW-Launcher-1.0.0-setup.exe` - 标准安装程序
- `dist/OpenCLAW-Launcher-1.0.0-portable.exe` - 便携版本

## 📖 使用指南

### 首次启动
1. 应用会自动检测系统中的 OpenCLAW
2. 如果未检测到，会提示下载或手动定位

### 安装向导
1. **选择安装位置** - 选择 C 盘、Program Files 或自定义路径
2. **选择模型源** - 本地模型、云端 API 或混合模式
3. **系统检查** - 验证系统满足最低要求
4. **确认安装** - 看摘要信息并点击"完成并安装"

### 主页功能
- 显示 OpenCLAW 运行状态
- 一键启动/停止
- 快速访问模型管理和设置
- 显示版本和安装路径

### 模型管理
- **本地模型** - 添加、查看、删除本地大模型
- **云端模型** - 配置 API 服务（OpenAI、Claude 等）
- **模型库** - 浏览推荐模型并下载

### API 管理
- 添加/编辑/删除 API 配置
- 测试 API 连接
- 查看 API 使用统计
- 快速配置预设 API（OpenAI、Claude、LocalAI、Ollama）

### 设置
- **通用** - 自动启动、后台运行
- **高级** - 日志级别、内存限制、超时设置
- **更新** - 检查和安装更新
- **数据管理** - 创建系统还原点、清理缓存
- **系统信息** - 查看详细的硬件信息

## 🔧 自定义开发

### 添加新页面
1. 在 `src/views/` 创建新的 `.vue` 文件
2. 在 `src/router/index.ts` 添加路由
3. 在 `src/views/Layout.vue` 的 `navItems` 中添加导航项

### 添加 IPC 处理程序
1. 在 `electron/main/services/` 创建服务文件
2. 在 `electron/main/ipc.ts` 注册 IPC 监听器
3. 在 `electron/preload/index.ts` 导出 API

### 样式定制
编辑 `tailwind.config.ts` 修改颜色、间距等。

## 🐛 常见问题

### Q: "Failed to launch Electron"
A: 确保已运行 `npm install` 并且 Node.js 版本 >= 16

### Q: "Cannot find module"
A: 删除 `node_modules` 和 `package-lock.json`，重新运行 `npm install`

### Q: OpenCLAW 无法检测
A: 使用"手动定位"功能或检查 OpenCLAW 是否正确安装

### Q: API 连接失败
A: 检查网络连接、API 地址和 API Key 是否正确

## 📚 项目文件说明

| 文件/目录 | 说明 |
|-----------|------|
| `electron/main/index.ts` | Electron 主进程入口 |
| `electron/main/ipc.ts` | IPC 通信处理 |
| `electron/main/services/` | 业务逻辑服务 |
| `electron/preload/index.ts` | 预加载脚本（安全隔离） |
| `src/main.ts` | Vue 应用入口 |
| `src/App.vue` | 根组件 |
| `src/views/` | 页面组件 |
| `src/router/` | 路由配置 |
| `src/stores/` | 状态管理 |
| `package.json` | 项目配置和依赖 |
| `vite.config.ts` | Vite 构建配置 |
| `tailwind.config.ts` | Tailwind 样式配置 |

## 🎓 学习资源

- [Electron 文档](https://www.electronjs.org/docs)
- [Vue 3 文档](https://vuejs.org/)
- [Vite 文档](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Pinia 文档](https://pinia.vuejs.org/)

## 📝 下一步建议

1. **替换 OpenCLAW 官方地址** - 更新下载链接和 GitHub 仓库地址
2. **配置签名** - 添加代码签名以便分发
3. **多语言支持** - 添加国际化（i18n）
4. **CI/CD** - 设置 GitHub Actions 自动构建
5. **错误处理改进** - 添加更详细的错误日志和用户提示
6. **性能优化** - 优化大文件下载和解压
7. **安全加固** - 验证下载文件的完整性和签名

## 💡 关键技术亮点

- **Electron Context Isolation** - 安全的进程隔离
- **TypeScript** - 全类型检查，开发更安全
- **Tailwind CSS** - 原子化 CSS，快速开发
- **Pinia** - 轻量级状态管理
- **Vite** - 极速热更新和打包
- **异步处理** - 完善的 Promise 和 async/await 支持

## ✨ 应用亮点

1. **用户友好** - 直观的安装向导和清晰的界面
2. **功能完整** - 覆盖安装、管理、更新、监控全流程
3. **性能优异** - 轻量级框架、快速启动
4. **易于扩展** - 模块化架构，易于添加新功能
5. **专业外观** - 现代深色主题，符合专业应用标准

---

🎉 **项目已准备就绪！现在您可以开始开发和定制了。**

有任何问题，请参考本文件或官方文档。祝您开发愉快！
