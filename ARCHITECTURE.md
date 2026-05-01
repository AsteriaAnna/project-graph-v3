# deeply - 技术架构文档

## 一、架构分层

```
┌─────────────────────────────────────────────────┐
│                    表现层                        │
│  职责：交互响应、视觉呈现                         │
├─────────────────────────────────────────────────┤
│                    业务层                        │
│  职责：状态管理、业务规则                         │
├─────────────────────────────────────────────────┤
│                    基础设施层                    │
│  职责：图谱引擎、数据加载                         │
└─────────────────────────────────────────────────┘
```

## 二、核心数据流

```
JSON Data → DataLoader → AppContext → GraphCanvas → ReactFlow
                                              ↓
                                         DetailPanel
```

## 三、技术决策

| 决策项 | 选择 | 理由 |
|--------|------|------|
| 图谱库 | ReactFlow | 开箱即用，虚拟化支持 |
| 状态管理 | React Context + useReducer | V1 场景简单 |
| 数据方案 | 静态 JSON | 无后端需求 |
| 部署方案 | Vercel | CDN 加速 |

## 四、组件设计

| 组件 | 职责 | 类型 |
|------|------|------|
| AppContext | 全局状态管理 | 容器组件 |
| GraphCanvas | ReactFlow 容器 | 容器组件 |
| DetailPanel | 显示选中节点详情 | 容器组件 |
| ProjectNode/AbilityNode/SkillNode | 节点渲染 | 原子组件 |
| CustomEdge | 连接线渲染 | 原子组件 |

## 五、状态设计

```typescript
interface AppState {
  nodes: Node[];
  connections: Connection[];
  selectedNodeId: string | null;
}

type AppAction =
  | { type: 'LOAD_DATA'; payload: { nodes: Node[]; connections: Connection[] } }
  | { type: 'SELECT_NODE'; payload: string | null };
```

## 六、受控模式

ReactFlow 使用受控模式，所有状态由外部 React 状态管理：

```typescript
const [nodes, setNodes] = useState<Node[]>([]);
const [selectedNode, setSelectedNode] = useState<Node | null>(null);

<ReactFlow
  nodes={nodes}
  onNodesChange={setNodes}
  onNodeClick={(_, node) => setSelectedNode(node as Node)}
/>
```

## V1 冻结声明

V1 仅做：静态节点/连接渲染、三种节点类型展示、点击选中显示详情。

V1 不做任何其他事。