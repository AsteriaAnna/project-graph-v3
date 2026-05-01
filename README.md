# deeply - 个人简历知识图谱

## 快速开始

### 前置条件

1. 安装 Volta（推荐用于 Node.js 版本管理）

### 初始化项目

```bash
npm run init
```

### 开发运行

```bash
npm run dev
```

访问 http://localhost:5173

### 标准命令

| 命令 | 说明 |
|------|------|
| `npm run init` | 安装依赖（新人入职/换新电脑后运行） |
| `npm run dev` | 启动开发服务器 |
| `npm run typecheck` | 仅运行类型检查 |
| `npm run lint` | 检查代码问题 |
| `npm run lint:fix` | 自动修复可自动修复的代码问题 |
| `npm run build` | 生产构建 |
| `npm run doctor` | 环境健康检查（AI/开发者可用 --json 输出 JSON 格式 |

## 技术栈

- React 18 + TypeScript + Vite
- ReactFlow - 图谱渲染
- TailwindCSS - 样式
- Volta - 版本锁定

## 环境哲学

这个项目严格遵循**环境即代码（Environment as Code）**理念，保证：

- ✅ Node.js/npm 版本通过 Volta 锁定
- ✅ 统一的 npm scripts 动词
- ✅ doctor 脚本进行环境自检
- ✅ AI 协作有章可循（见 CONTRIBUTING.md）
