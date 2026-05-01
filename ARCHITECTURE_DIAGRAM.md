# deeply - 系统架构图

## 架构图

```mermaid
graph TD
    User(["👤 User"])
    Vercel["Vercel CDN"]
    StaticJSON["graph-data.json"]

    subgraph App["🐚 deeply App"]
        Context["AppContext\n(GraphState + SelectedNode)"]
        GraphCanvas["GraphCanvas\n(ReactFlow)"]
        DetailPanel["DetailPanel"]
        DataLoader["DataLoader"]
    end

    User -->|点击节点| GraphCanvas
    Vercel -->|托管| StaticJSON
    StaticJSON -->|加载| DataLoader
    DataLoader -->|数据| Context
    Context -->|状态| GraphCanvas
    Context -->|selectedNode| DetailPanel
    GraphCanvas -->|渲染| ProjectNode & AbilityNode & SkillNode & CustomEdge
```

## 数据流

### 初始化
```
graph-data.json → DataLoader → AppContext → GraphCanvas → ReactFlow
```

### 用户交互
```
User 点击节点 → GraphCanvas → AppContext → DetailPanel
```

## 组件职责

| 组件 | 职责 |
|------|------|
| AppContext | 全局状态管理 |
| GraphCanvas | ReactFlow 容器 |
| DetailPanel | 显示选中节点详情 |
| DataLoader | 加载 JSON 数据 |

## V1 冻结声明

V1 仅做：静态节点/连接渲染、三种节点类型展示、点击选中显示详情。

V1 不做任何其他事。