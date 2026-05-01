# deeply - 领域建模

## 四步法概述

1. 提炼"名词"——识别核心实体（Entity）
2. 定义"属性"——挖掘值对象（Value Object）
3. 梳理"动词"——建立关系（Relationship）
4. 生成 ER 图——可视化领域模型

## 核心实体

| 实体 | 唯一标识 | 生命周期 |
|------|---------|---------|
| Node | id | 展示 ↔ 选中 |
| Connection | id | 展示 |
| Graph | - | 加载 → 渲染 |

## 数据模型

```typescript
type NodeType = 'project' | 'ability' | 'skill';

interface Node {
  id: string;
  type: NodeType;
  name: string;
  description: string;
  detail: string;
  x: number;
  y: number;
  icon?: string;
  color: string;
  size: number;
}

interface Connection {
  id: string;
  from: string;
  to: string;
  strength: number;
}

interface Graph {
  nodes: Node[];
  connections: Connection[];
  selectedNodeId: string | null;
}
```

## 关系模型

| 关系 | 类型 |
|------|------|
| Graph → Node | 1:N |
| Graph → Connection | 1:N |
| Connection → Node (from/to) | N:1 |

## ER 图

![ER图](https://mermaid.ink/svg/pako:eNqNkcFuwjAMhu97Cos7L7DbVNiGJqUIcUMcssQLlhq7SoK0DvbuUwt0VTJp5JR8-f37d4JhQdoF7R8AAF42T-tXOJ_nczmBqhdLeAQjnDRxLAVVrdSy2q5qlcuG0r9Us4OOIMfkhNjN7tASG_GjdpLhNOz7FVMgdkAW1m8jVGJxtwcWi3GElTCjSSS82_eBr4eYW0Vs0CS0vcnKwvPF9vs3wpD5jgTbrkVIXYu5lLUvmMVoArV9ovIqaWpGykf_jgE-c9AViUzpZaSRkFdG-sJ8yMln_DPqFX4E8bfHmuAkU3hrmAKyS4dL0x-4E661)

```mermaid
erDiagram
    GRAPH ||--o{ NODE : contains
    GRAPH ||--o{ CONNECTION : contains
    NODE ||--o{ CONNECTION : "has outgoing"
    NODE ||--o{ CONNECTION : "has incoming"
```

## 类图

![类图](https://mermaid.ink/svg/pako:eNqNU11PwjAUffdX3PC0qTzwSgiJ4kemRInsxRAeancdTbZ2aYsRif_dtCtbRweRh7Gec-_ZPactLYhSd4zkkpQXAADUAPAoSbWBvUXMb_giMlytgYsMVYvOBOdINRN8tQbaLLwKpSXjOSgskGrMjEySNfQVySwUmYcVj1tOYim-0NJOhdvuuNPejhC1r3aWQMordYKmrCNYz3n2mznqpecmisH8Wf7XPr0Yra19kAbLusGmuwpB7yoMKjkpQzBDRSWrjJEeThNWtDDflh8o4TtAduFUtEePikLIoFmxH-wkkmRRDHVLBzfOXEKp789wC6GY3YwYDq_-RrT8wcM1HGaP--P2DsD50B30KUUZgFqEdrVEnuvNvyw_SFGeCEP040snH8XO4OnDZE9K620yQb4tURLjeTpt8MXb69P9LG3WN7fJPEnfm_XyOZnPj79S3_nBaADD4RQGl4P6-I7NLdGEuVsdVnmpH9V6jCm0DaNGtkn_fJnbD7syVBPDGDZE_QGJh04m)

```mermaid
classDiagram
    class Graph {
        -Node[] nodes
        -Connection[] connections
        -string selectedNodeId
        +selectNode(string nodeId)
    }

    class Node {
        -string id
        -NodeType type
        -string name
        -Position position
        -NodeStyle style
    }

    class Connection {
        -string id
        -string from
        -string to
        -number strength
    }

    class NodeType {
        <<enumeration>>
        PROJECT
        ABILITY
        SKILL
    }

    Graph "1" --> "*" Node
    Graph "1" --> "*" Connection
    Connection "*" --> "1" Node : from
    Connection "*" --> "1" Node : to
    Node --> NodeType
```

## V1 冻结声明

V1 仅做：静态节点/连接渲染、三种节点类型展示、点击选中显示详情。

V1 不做任何其他事。