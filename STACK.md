# deeply - 技术栈选择

## 项目分析

- 阶段：V1 MVP
- 核心：个人简历知识图谱展示
- 交互：浏览、点击查看详情，无登录/持久化需求
- 数据：静态 JSON

## 技术栈

| 类别 | 选择 | 理由 |
|------|------|------|
| 框架 | React + TypeScript | 类型安全，生态成熟 |
| 构建 | Vite | 快速构建 |
| 样式 | Tailwind CSS | 原子化，快速开发 |
| 图谱 | ReactFlow | 开箱即用，虚拟化支持 |
| 数据 | 静态 JSON | MVP 友好 |
| 部署 | Vercel | CDN 加速 |

## 目录结构

```
deeply/
├── src/
│   ├── components/
│   │   ├── Graph/
│   │   ├── Node/
│   │   └── DetailPanel/
│   ├── data/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
└── package.json
```

## V1 冻结声明

V1 仅做：静态节点/连接渲染、三种节点类型展示、点击选中显示详情。

V1 不做任何其他事。