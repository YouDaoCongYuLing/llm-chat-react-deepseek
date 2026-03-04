# LLM Chat React

一个基于 React + TypeScript 的智能 AI 对话应用，支持流式响应、Markdown 渲染和代码高亮。

[English](#english) | [中文](#中文)

---

## 中文

### 致谢

本项目的设计灵感来源于 [llm-chat-box2.0](https://github.com/Solomon-He/llm-chat-box2.0) by [Solomon-He](https://github.com/Solomon-He)，由原 Vue 版本重构为 React + TypeScript 实现。感谢原作者的开源分享！

### 功能特性

- 🤖 **智能对话** - 支持多轮上下文对话
- ⚡ **流式响应** - 实时显示 AI 回复内容
- 📝 **Markdown 渲染** - 完整支持 Markdown 格式，包括表格、列表等
- 💻 **代码高亮** - 使用 Highlight.js 实现代码语法高亮，支持主题切换
- 📎 **文件上传** - 支持图片和文档上传预览
- 💾 **会话管理** - 多会话创建、切换、编辑和删除
- ⚙️ **设置面板** - 模型选择、参数调整、API Key 配置
- 🧠 **深度思考** - 展示 AI 推理过程

### 技术栈

- **React 18** - UI 框架
- **TypeScript** - 类型系统
- **Vite** - 构建工具
- **React Router** - 路由管理
- **Zustand** - 状态管理
- **SCSS** - 样式预处理
- **Markdown-it** - Markdown 渲染
- **Highlight.js** - 代码高亮

### 项目结构

```
src/
├── components/      # React 组件
│   ├── ChatInput.tsx
│   ├── ChatMessage.tsx
│   ├── DialogEdit.tsx
│   ├── PopupMenu.tsx
│   ├── SearchDialog.tsx
│   └── SettingsPanel.tsx
├── stores/          # Zustand 状态管理
│   ├── chat.ts
│   └── setting.ts
├── utils/           # 工具函数
│   ├── api.ts
│   ├── markdown.ts
│   └── messageHandler.ts
├── views/           # 页面组件
│   ├── HomePage.tsx
│   └── ChatView.tsx
├── App.tsx
└── main.tsx
```

### 快速开始

```bash
# 克隆项目
git clone <repository-url>
cd llm-react

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 打开浏览器访问 http://localhost:5173
```

### 构建

```bash
# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

### 配置

首次使用时，需要在设置面板中配置：

1. **API Key** - 你的 LLM API 密钥
2. **API 地址** - 模型服务地址（可选，默认为 OpenAI 格式）
3. **模型选择** - 选择要使用的模型

### 注意事项

1. **API Key**：请妥善保管你的 API Key，建议仅在本地使用
2. **浏览器兼容性**：需要支持 ES6+ 和现代浏览器 API
3. **图片路径**：项目中使用的图片路径在生产环境中可能需要调整

---

## English

### Acknowledgements

This project is inspired by [llm-chat-box2.0](https://github.com/Solomon-He/llm-chat-box2.0) by [Solomon-He](https://github.com/Solomon-He), refactored from the original Vue version to React + TypeScript. Thanks to the original author for open-sourcing!

### Features

- 🤖 **Intelligent Chat** - Multi-turn context-aware conversations
- ⚡ **Streaming Response** - Real-time AI response display
- 📝 **Markdown Rendering** - Full Markdown support including tables and lists
- 💻 **Code Highlighting** - Syntax highlighting with Highlight.js, theme switchable
- 📎 **File Upload** - Image and document upload with preview
- 💾 **Session Management** - Create, switch, edit and delete multiple sessions
- ⚙️ **Settings Panel** - Model selection, parameter tuning, API Key configuration
- 🧠 **Reasoning Display** - Show AI reasoning process

### Tech Stack

- **React 18** - UI Framework
- **TypeScript** - Type System
- **Vite** - Build Tool
- **React Router** - Routing
- **Zustand** - State Management
- **SCSS** - CSS Preprocessor
- **Markdown-it** - Markdown Rendering
- **Highlight.js** - Code Highlighting

### Quick Start

```bash
# Clone the repository
git clone <repository-url>
cd llm-react

# Install dependencies
npm install

# Start development server
npm run dev

# Open browser and visit http://localhost:5173
```

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Configuration

On first use, configure in the settings panel:

1. **API Key** - Your LLM API key
2. **API URL** - Model service URL (optional, defaults to OpenAI format)
3. **Model Selection** - Choose the model to use

---

## License

MIT

## Contributing

欢迎提交 Issue 和 Pull Request！

欢迎提交 Issue 和 Pull Request！
