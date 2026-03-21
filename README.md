# OpenCLAW Launcher

> OpenCLAW 的桌面啟動器 - 簡單、直觀、高效

[![Version](https://img.shields.io/github/package-json/v/dyxiguajun/openclaw-launcher)](https://github.com/dyxiguajun/openclaw-launcher)
[![License](https://img.shields.io/github/license/dyxiguajun/openclaw-launcher)](LICENSE)
[![Last Commit](https://img.shields.io/github/last-commit/dyxiguajun/openclaw-launcher)](https://github.com/dyxiguajun/openclaw-launcher/commits/main)

---

## 🚀 快速開始

### 安裝
```bash
# 克隆項目
git clone https://github.com/dyxiguajun/openclaw-launcher.git
cd openclaw-launcher

# 安裝依賴
npm install

# 啟動應用
npm run electron:serve
```

### 構建
```bash
# 構建所有平台
npm run electron:build

# 或指定平台
npm run electron:build -- --win
npm run electron:build -- --mac
npm run electron:build -- --linux
```

---

## ✨ 功能特性

### 📊 實時狀態監控
- **運行狀態**：實時顯示服務運行狀態（帶脈衝動畫）
- **版本信息**：當前安裝的 OpenCLAW 版本
- **網關端口**：服務監聽端口
- **安裝路徑**：OpenCLAW 安裝位置

### ⚡ 一鍵控制
- **啟動/停止**：快速啟動或停止 OpenCLAW 服務
- **重啟服務**：一鍵重啟，無需手動操作
- **狀態反饋**：操作時顯示加載動畫和提示

### 🚀 快速訪問
- **模型管理**：快速進入模型配置頁面
- **系統設置**：訪問系統設置
- **Control UI**：一鍵打開網頁版管理界面
- **安裝管理**：管理安裝和版本

### 🔧 高級功能
- **檢查更新**：自動檢查並提示新版本
- **查看日誌**：快速訪問運行日誌
- **打開終端**：一鍵啟動命令行終端
- **關於信息**：查看版本和系統信息

### 💡 智能提示
- **三色消息系統**：成功（綠）、錯誤（紅）、信息（灰）
- **動畫效果**：平滑的進入/退出動畫
- **自動消失**：3 秒後自動關閉，不干擾操作

### 📱 響應式設計
- **移動優先**：適配各種屏幕尺寸
- **自適應網格**：自動調整佈局
- **觸控友好**：按鈕尺寸適合觸控操作

---

## 📸 界面預覽

### 主界面
```
┌─────────────────────────────────────────────────────┐
│  運行中  │  版本  │  端口  │  路徑                │
│  🟢      │ 2026.3 │ 18789  │ C:\...\openclaw     │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ┌─────────────┐  ┌─────────────┐                 │
│  │ ⚡ 運行控制 │  │ 🚀 快速訪問 │                 │
│  │ ▶️ 啟動     │  │ 🤖 模型管理 │ ⚙️ 設置       │
│  │ ⏹️ 停止     │  │ 🌐 ControlUI│ 📦 安裝       │
│  │ 🔄 重啟     │  └─────────────┘                 │
│  └─────────────┘                                  │
│  ┌─────────────────────────────────────────────┐  │
│  │ 🔧 高級操作                                 │  │
│  │ 📥 檢查  │ 📋 日誌  │ 💻 終端  │ ℹ️ 關於  │  │
│  └─────────────────────────────────────────────┘  │
│                                                     │
│  ┌──────────┬──────────┬──────────┐               │
│  │ 最近操作 │ 磁盤使用 │ 系統信息 │               │
│  └──────────┴──────────┴──────────┘               │
└─────────────────────────────────────────────────────┘
```

---

## 📖 使用文檔

詳細的使用說明請查看：
- [用戶操作指南](USER_GUIDE.md) - 完整的操作說明
- [優化報告](OPTIMIZATION.md) - 改進詳情和技術細節

### 快速上手

1. **首次使用**
   - 點擊「下載並安裝」安裝 OpenCLAW
   - 點擊「啟動 OpenCLAW」啟動服務
   - 點擊「Control UI」打開管理界面

2. **日常使用**
   - 啟動服務 → 使用功能 → 停止服務
   - 定期檢查更新
   - 查看日誌了解運行狀態

3. **高級操作**
   - 使用終端執行命令
   - 查看詳細日誌
   - 管理配置和插件

---

## 🛠️ 技術棧

- **框架**: Vue 3 + TypeScript
- **桌面**: Electron
- **樣式**: Tailwind CSS
- **狀態管理**: Pinia
- **路由**: Vue Router
- **構建工具**: Vite

---

## 📦 項目結構

```
openclaw-launcher/
├── electron/           # Electron 主進程
│   └── main/          # 主進程代碼
├── src/               # 前端代碼
│   ├── components/    # Vue 組件
│   ├── views/         # 頁面視圖
│   ├── stores/        # Pinia 狀態管理
│   └── utils/         # 工具函數
├── USER_GUIDE.md      # 用戶操作指南
├── OPTIMIZATION.md    # 優化報告
└── README.md          # 本文件
```

---

## 🔧 開發指南

### 環境要求
- Node.js >= 18.0.0
- npm >= 9.0.0

### 安裝依賴
```bash
npm install
```

### 開發模式
```bash
npm run electron:serve
```

### 構建發布
```bash
npm run electron:build
```

---

## 📝 更新日誌

### v1.0.0 (2026-03-20)
- ✨ 全新設計的主界面，模塊化佈局
- 🎨 優化狀態顯示，增加 4 個狀態卡片
- 🚀 新增三個功能模塊：運行控制、快速訪問、高級操作
- 💡 添加消息提示系統（成功/錯誤/信息）
- 🎨 改進按鈕狀態反饋和加載動畫
- 📊 新增統計信息區塊
- 📚 添加完整的優化報告和用戶指南

---

## 🤝 貢獻

歡迎提交 Issue 和 Pull Request！

1. Fork 本項目
2. 創建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 開啟 Pull Request

---

## 📄 許可證

MIT License - [查看許可證](LICENSE)

---

## 🙏 致謝

- [OpenCLAW](https://github.com/openclaw/openclaw) - OpenCLAW 項目
- [Vue.js](https://vuejs.org/) - Vue 框架
- [Electron](https://www.electronjs.org/) - Electron 框架
- [Tailwind CSS](https://tailwindcss.com/) - Tailwind CSS

---

## 📞 聯繫

- **作者**: dyxiguajun
- **GitHub**: [@dyxiguajun](https://github.com/dyxiguajun)
- **項目地址**: [https://github.com/dyxiguajun/openclaw-launcher](https://github.com/dyxiguajun/openclaw-launcher)

---

**如果這個項目對你有幫助，請給個 ⭐ Star 支持一下！**
