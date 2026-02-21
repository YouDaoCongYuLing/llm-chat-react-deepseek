# 项目描述模板

## 版本一：通用AI聊天助手（推荐）

**2024.11-2025.01**                            智能AI聊天助手项目

**技术栈：** HTML、CSS、TypeScript、React 18 + Vite、React Router、Zustand、Markdown-it、Highlight.js

**项目描述：** 基于大语言模型的智能对话应用，支持流式响应、多轮上下文对话、Markdown渲染和代码高亮。从Vue3项目重构为React版本，采用TypeScript确保类型安全，使用Zustand进行状态管理，实现对话历史的持久化存储和会话管理功能。

**核心技术点：**
- 使用 React 18 Hooks 和 TypeScript 构建类型安全的组件化架构，采用函数式组件和组合式API设计，提升代码可维护性和复用性
- 使用 React Router 实现路由管理，结合 React.lazy 实现组件异步加载，降低首屏包体积，加快初次加载速度
- 使用 Zustand 进行状态管理，结合 persist 中间件实现对话历史和用户设置的本地持久化，支持多会话的创建、切换、编辑和删除
- 使用 Fetch API 和 ReadableStream 实现 SSE 流式响应处理，通过 TextDecoder 逐行解析数据流，实时更新消息内容，支持流式和非流式两种响应模式
- 使用 Markdown-it 和 Highlight.js 实现 Markdown 文本渲染和代码语法高亮，支持代码块主题切换、代码复制、表格、列表等丰富格式展示
- 使用 File API 实现文件和图片上传预览功能，支持多种文件格式识别，通过 URL.createObjectURL 实现本地预览，优化用户交互体验
- 使用 CSS 变量和响应式设计实现主题适配，支持自定义滚动条样式，通过 useEffect 和 useRef 实现消息列表自动滚动到底部

**项目成果：** 从零构建了一个功能完整的AI聊天应用，实现了流式响应、Markdown渲染、代码高亮等核心功能，相比原Vue版本提升了类型安全性和代码可维护性。支持多会话管理和历史对话回溯，大大提升了用户的使用体验和操作效率。

---

## 版本二：开发者AI助手（更具体）

**2024.11-2025.01**                            开发者AI代码助手项目

**技术栈：** HTML、CSS、TypeScript、React 18 + Vite、React Router、Zustand、Markdown-it、Highlight.js

**项目描述：** 面向开发者的智能代码助手应用，基于大语言模型提供代码生成、技术问答、代码审查等功能。支持流式响应、多轮上下文对话、Markdown渲染和代码高亮，帮助开发者快速获取技术资料、解决编程问题。

**核心技术点：**
- 使用 React 18 Hooks 和 TypeScript 构建类型安全的组件化架构，采用函数式组件和组合式API设计，提升代码可维护性和复用性
- 使用 React Router 实现路由管理，结合 React.lazy 实现组件异步加载，降低首屏包体积，加快初次加载速度
- 使用 Zustand 进行状态管理，结合 persist 中间件实现对话历史和用户设置的本地持久化，支持多会话的创建、切换、编辑和删除
- 使用 Fetch API 和 ReadableStream 实现 SSE 流式响应处理，通过 TextDecoder 逐行解析数据流，实时更新消息内容，支持流式和非流式两种响应模式
- 使用 Markdown-it 和 Highlight.js 实现 Markdown 文本渲染和代码语法高亮，支持代码块主题切换、代码复制、表格、列表等丰富格式展示，满足开发者查看代码的需求
- 使用 File API 实现文件和图片上传预览功能，支持代码文件、图片等多种格式，通过 URL.createObjectURL 实现本地预览
- 使用 CSS 变量和响应式设计实现主题适配，通过 useEffect 和 useRef 实现消息列表自动滚动，优化开发者查看长代码的体验

**项目成果：** 从零构建了一个面向开发者的AI代码助手，实现了流式响应、Markdown渲染、代码高亮等核心功能，支持多会话管理和历史对话回溯。相比传统文档查询方式，大大提升了开发者获取技术资料和解决编程问题的效率。

---

## 版本三：简洁版（适合简历）

**2024.11-2025.01**                            智能AI聊天助手项目

**技术栈：** TypeScript、React 18 + Vite、React Router、Zustand、Markdown-it、Highlight.js

**项目描述：** 基于大语言模型的智能对话应用，支持流式响应、多轮上下文对话、Markdown渲染和代码高亮。从Vue3项目重构为React版本，采用TypeScript确保类型安全。

**核心技术点：**
- 使用 React 18 Hooks 和 TypeScript 构建类型安全的组件化架构
- 使用 React Router 实现路由管理，结合 React.lazy 实现组件异步加载，降低首屏包体积
- 使用 Zustand 进行状态管理，结合 persist 中间件实现对话历史的本地持久化
- 使用 Fetch API 和 ReadableStream 实现 SSE 流式响应处理，实时更新消息内容
- 使用 Markdown-it 和 Highlight.js 实现 Markdown 渲染和代码语法高亮，支持代码块主题切换和代码复制
- 使用 File API 实现文件和图片上传预览功能

**项目成果：** 从零构建了一个功能完整的AI聊天应用，实现了流式响应、Markdown渲染、代码高亮等核心功能，支持多会话管理和历史对话回溯，提升了用户的使用体验。


