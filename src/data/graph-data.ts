import { NodeData, ConnectionData } from '../types';

export const graphData = {
  nodes: [
    {
      id: 'project-1',
      type: 'project' as const,
      name: '电商平台重构',
      description: '基于 React + TypeScript 的现代化电商系统',
      detail: '负责整个前端架构，从 0 到 1 搭建，使用 React 18 + TypeScript + Vite，实现了商品展示、购物车、订单管理等核心功能。',
      color: '#3b82f6',
      size: 200,
      icon: '🛒'
    },
    {
      id: 'ability-1',
      type: 'ability' as const,
      name: '前端架构',
      description: '复杂应用的架构设计能力',
      detail: '擅长设计可扩展的前端架构，包括组件化、状态管理、性能优化等方面。',
      color: '#10b981',
      size: 150,
      icon: '🏗️'
    },
    {
      id: 'ability-2',
      type: 'ability' as const,
      name: '全栈开发',
      description: '前后端一体化开发能力',
      detail: '能够独立完成全栈项目，包括前端界面、后端 API、数据库设计等。',
      color: '#10b981',
      size: 150,
      icon: '🔧'
    },
    {
      id: 'skill-1',
      type: 'skill' as const,
      name: 'React',
      description: '核心前端框架',
      detail: '精通 React 生态，包括 React 18 新特性、Hooks、Context、性能优化等。',
      color: '#f59e0b',
      size: 120,
      icon: '⚛️'
    },
    {
      id: 'skill-2',
      type: 'skill' as const,
      name: 'TypeScript',
      description: '类型安全的 JavaScript',
      detail: '熟练使用 TypeScript，包括泛型、类型体操、类型声明等高级特性。',
      color: '#f59e0b',
      size: 120,
      icon: '📘'
    },
    {
      id: 'skill-3',
      type: 'skill' as const,
      name: 'Node.js',
      description: '后端运行时',
      detail: '熟练使用 Node.js 开发后端服务，包括 Express、Koa 等框架。',
      color: '#f59e0b',
      size: 120,
      icon: '🟢'
    }
  ] as NodeData[],
  connections: [
    { id: 'conn-1', from: 'project-1', to: 'ability-1', strength: 1.0 },
    { id: 'conn-2', from: 'project-1', to: 'ability-2', strength: 0.8 },
    { id: 'conn-3', from: 'ability-1', to: 'skill-1', strength: 1.0 },
    { id: 'conn-4', from: 'ability-1', to: 'skill-2', strength: 0.9 },
    { id: 'conn-5', from: 'ability-2', to: 'skill-1', strength: 0.8 },
    { id: 'conn-6', from: 'ability-2', to: 'skill-3', strength: 1.0 }
  ] as ConnectionData[]
};