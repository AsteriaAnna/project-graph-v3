# deeply - 系统时序图

## 场景一：初始化流程

![初始化流程](https://mermaid.ink/svg/pako:eNptk8Fu00AQhu88xdzBPIAPlkIikBAKElW5r5xVCQr2Yi8p3OKoQiVN25SEqhClaVELObUpIlAi2r4L0q6dEzwCyq5jr9e5WNrxt7__-Wfs45evsGPjUhWteejFLQAAgjxatasEORRWfewB8uHfcO9EHHLEPc9dT6De9uKc455iz8a1OfbnIPh7ubsoFEvlHFsgROp1PkEFY1J7My_lsBKi6JGLKouvd78opWWiRdeh-DWNvW4opRz9wEPkWRE5deTH4i21luOfYGTT-zV3XdI7o7QiWPEouxSDW8eeiPJOQpgwO57MBp_Z5oB93WLtfT4JwtGWuDMnDcuKYzWBv_uy341FLPKeAGPCsCyZrAnR-U9-0ZRINNng044A5WtDFY1ueqx_OBt85I1A8nBbNgAoDl77RoEQExK_McumvbA3EiSyabWOKE4GVyDEsKx0Piaw1lF0dcX619H4gn8Y8-2z7E1tluKR1nJ9wtp8PEYFUXT3ue86WTHJav2rbmQE8HDlcRkUNxW8TCLvJV0lE9ju3qwRLBfRmlJjUlcxPeraSeRiG1cooji1lLmmrKsJvP-d74-jVjNs_mLv29HNId85DVs_eCPQLWpWkrq-_srZsCxlmfnlNz7sysFmJZb8E0nJyFmWMmdtvtnRPWaFVCeGZa3KH-XgOjyZhsPT6Pyt4kUR0RvKZvAfyrf9VQ)

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant Browser as 🔍 Browser
    participant Vercel as ☁️ Vercel CDN
    participant App as 🐚 deeply App
    participant DataLoader as 📦 DataLoader
    participant AppContext as 🔄 AppContext
    participant GraphCanvas as 📊 GraphCanvas
    participant ReactFlow as 🎨 ReactFlow

    User->>Browser: 打开页面
    Browser->>Vercel: 请求页面资源
    Vercel-->>Browser: 返回静态页面 + React app

    Browser->>App: 初始化 React 应用
    App->>DataLoader: 加载图谱数据
    DataLoader->>Vercel: 请求 graph-data.json
    Vercel-->>DataLoader: 返回 JSON 数据
    DataLoader->>AppContext: 发送数据
    AppContext->>AppContext: 初始化 GraphState
    AppContext->>GraphCanvas: 更新节点和连接状态
    GraphCanvas->>ReactFlow: 渲染图谱
    ReactFlow-->>GraphCanvas: 渲染完成
    GraphCanvas-->>User: 显示知识图谱
```

## 场景二：用户交互流程

![用户交互流程](https://mermaid.ink/svg/pako:eNp1kttKw0AQhu99in0A-wK5CEhbRZAqHq5lSRYN1CQma_WyrRWxpWoPilhrVUotgraISg9qXybdtHc-gjSryWajNwsz-_0z_8yuibZ3kCqhiAI3DLg1BQAAOjSwIik6VDFYM5EBoAm-aoW6EwSIOQPqm2GoJqBJwVKWzQX4ZQQlPBvXdil93PQyAXZG18OaitEepnA5w6QCdARhqMSXoIriP04ybM7hnSOmYQS0BDKciaYZRgCjbNpOd-10d3jYt3p1q1ckrym7mXOEEzwkisx4AqAoqZ1anQcqdlAoYSUBMQrsgolDoujOLgDr_WacLP52zln9N38h_5rcKMQbGg3Kw8o1rWNfZqgna3BLUi1HKaN_Sv5hz9u2AEb3jeFJAaxEF6Lh1fXYYiQKSClvfVzxVfmJ3Qvu7byQ60QqL-S8DUwURxJGckyT0bzsWfTpfI9HVzhOHlmdRzo3OWuT_BPvkDPi5vnfwsR8K9J5JrUSbTJqNcj-gWeQlYVEcfJrBEAuPu16j6Lj6h2pDnhXjOwbhh1vSQ)

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant GraphCanvas as 📊 GraphCanvas
    participant ReactFlow as 🎨 ReactFlow
    participant AppContext as 🔄 AppContext
    participant DetailPanel as 📄 DetailPanel

    User->>GraphCanvas: 点击某个节点
    GraphCanvas->>ReactFlow: 传递点击事件
    ReactFlow-->>GraphCanvas: 返回点击的节点信息
    GraphCanvas->>AppContext: 触发 SELECT_NODE 操作
    AppContext->>AppContext: 更新 selectedNodeId
    AppContext->>DetailPanel: 传递选中节点数据
    DetailPanel-->>User: 显示详情面板
```

## V1 冻结声明

V1 仅做：静态节点/连接渲染、三种节点类型展示、点击选中显示详情。

V1 不做任何其他事。