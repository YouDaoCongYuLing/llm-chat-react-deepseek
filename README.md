# LLM Chat React 版本

这是从 Vue 项目 `llm-chat-box2.0` 重构而来的 React 版本。

## 项目结构

```
llm-react/
├── src/
│   ├── assets/          # 静态资源（图片、样式等）
│   ├── components/      # React 组件
│   │   ├── ChatInput.tsx
│   │   ├── ChatMessage.tsx
│   │   ├── DialogEdit.tsx
│   │   ├── PopupMenu.tsx
│   │   ├── SearchDialog.tsx
│   │   └── SettingsPanel.tsx
│   ├── stores/          # Zustand 状态管理
│   │   ├── chat.ts      # 聊天相关状态
│   │   └── setting.ts   # 设置相关状态
│   ├── utils/           # 工具函数
│   │   ├── api.ts       # API 调用
│   │   ├── markdown.ts  # Markdown 渲染
│   │   └── messageHandler.ts  # 消息处理
│   ├── views/           # 页面组件
│   │   ├── HomePage.tsx
│   │   └── ChatView.tsx
│   ├── App.tsx          # 根组件
│   └── main.tsx         # 入口文件
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 技术栈

- **React 18** - UI 框架
- **TypeScript** - 类型系统
- **Vite** - 构建工具
- **React Router** - 路由管理
- **Zustand** - 状态管理（替代 Pinia）
- **SCSS** - 样式预处理
- **Markdown-it** - Markdown 渲染
- **Highlight.js** - 代码高亮

## 主要改动

### 1. 状态管理
- **Vue Pinia** → **React Zustand**
- 使用 `zustand` 的 `persist` 中间件实现数据持久化

### 2. 路由
- **Vue Router** → **React Router**
- 使用 `react-router-dom` v6

### 3. 组件转换
- Vue 单文件组件（`.vue`）→ React 函数组件（`.tsx`）
- `v-model` → `useState` + `onChange`
- `computed` → `useMemo`
- `watch` → `useEffect`
- `ref` → `useRef`

### 4. 样式
- 保持 SCSS 样式文件结构
- Vue 的 `scoped` 样式 → CSS Modules 或全局样式

## 安装和运行

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build

# 预览构建结果
npm run preview
```

## 功能特性

- ✅ 智能对话
- ✅ 流式响应
- ✅ Markdown 渲染
- ✅ 代码高亮
- ✅ 文件上传（图片、文档）
- ✅ 对话历史管理
- ✅ 设置面板（模型选择、参数调整）
- ✅ 深度思考内容展示
- ✅ 消息重新生成

## 注意事项

1. **图片路径**: 项目中使用的图片路径为 `/src/assets/photo/xxx.png`，在生产环境中可能需要调整
2. **API Key**: 需要在设置面板中配置 API Key
3. **浏览器兼容性**: 需要支持 ES6+ 和现代浏览器 API

## 与原 Vue 版本的对比

| 特性 | Vue 版本 | React 版本 |
|------|---------|-----------|
| 框架 | Vue 3 | React 18 |
| 状态管理 | Pinia | Zustand |
| 路由 | Vue Router | React Router |
| 构建工具 | Vite | Vite |
| 类型系统 | JavaScript | TypeScript |
| 组件风格 | SFC | 函数组件 + Hooks |

## 开发建议

1. 使用 TypeScript 严格模式，确保类型安全
2. 遵循 React Hooks 最佳实践
3. 使用 Zustand 的 selector 优化性能
4. 保持组件单一职责原则
