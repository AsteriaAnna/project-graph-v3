# Deeply 项目日志系统使用指南

## 概述

本项目已经建立了一套完善的结构化日志系统，用于追踪应用运行状态、排查问题和分析性能。

## 日志系统特性

### 1. 结构化日志格式

所有日志都采用统一的 JSON 格式，包含以下关键字段：

```typescript
{
  "timestamp": "2026-01-04T10:30:25.123Z",  // ISO 8601 格式的时间戳（UTC）
  "level": "INFO",                             // 日志级别
  "service_name": "deeply-frontend",           // 服务名称
  "traceId": "trace_abc123",                  // 追踪ID（可选）
  "logger_name": "App",                        // 记录器名称
  "message": "Node selected",                  // 人类可读的消息
  "details": { ... },                          // 结构化详情（可选）
  "stack_trace": "..."                         // 错误堆栈（仅 ERROR 级别）
}
```

### 2. 日志级别

| 级别 | 用途 | 生产环境是否显示 |
|------|------|------------------|
| DEBUG | 调试信息，包含详细的变量值、执行流程 | ❌ 否 |
| INFO | 关键业务流程、状态变化、用户操作 | ✅ 是 |
| WARN | 警告信息，潜在问题但不影响功能 | ✅ 是 |
| ERROR | 错误信息，功能失败或异常 | ✅ 是 |

### 3. 核心工具函数

#### 获取 Logger 实例

```typescript
import { getLogger } from './utils/logger';

const logger = getLogger('MyComponent');  // 传入组件/模块名称
```

#### 记录日志

```typescript
// 调试日志
logger.debug('Component initialized', { prop1: 'value1' });

// 信息日志
logger.info('User clicked button', { button_id: 'submit' });

// 警告日志
logger.warn('Slow API response', { duration_ms: 5000 });

// 错误日志
logger.error('Failed to load data', { url: '/api/data' }, error);
```

#### 性能追踪

```typescript
// 同步操作
const result = logger.time('Process data', () => {
  return processData(data);
}, { data_size: data.length });

// 异步操作
const result = await logger.timeAsync('Fetch data', async () => {
  return fetchData(url);
}, { url });
```

## 项目中的日志点

### 1. 应用入口 (main.tsx)

- 应用初始化开始/结束
- 根元素检查

### 2. 应用上下文 (AppContext.tsx)

- 数据加载（节点和连接数量）
- 节点选中/取消选中
- 状态变化

### 3. 图谱画布 (GraphCanvas.tsx)

- 数据加载开始/结束（耗时统计）
- ReactFlow 数据转换
- 节点点击事件
- 渲染状态

### 4. 详情面板 (DetailPanel.tsx)

- 节点详情展示
- 无选中节点提示

## 最佳实践

### 1. 何时记录日志

✅ **在程序入口和出口** - 使用 `==>` 和 `<==` 前缀标识
✅ **在关键业务动作** - Who + Action + What
✅ **在状态变化时** - 记录变更前后的状态
✅ **在外部调用时** - 记录请求和响应
✅ **在错误处理中** - 记录完整错误堆栈

### 2. 日志内容要求

✅ **关键业务标识** - userId, nodeId, messageId 等
✅ **耗时统计** - 使用 duration_ms 记录性能
✅ **脱敏处理** - 从不记录密码、token、手机号等敏感信息
✅ **简洁明了** - 一句话说明发生了什么
✅ **结构化数据** - 使用 details 对象存储额外信息

### 3. 避免的常见错误

❌ 不要记录大对象或完整数据数组
❌ 不要在高频循环中逐条记录日志
❌ 不要使用随意拼接的字符串，使用结构化数据
❌ 不要在生产环境输出 DEBUG 级别的日志

## 如何查看日志

1. 打开浏览器开发者工具 (F12)
2. 切换到 Console 标签页
3. 日志会按照级别以不同颜色显示

## 日志示例

当用户点击一个节点时，会看到类似以下的日志：

```
[2026-05-02T10:30:00.000Z] [INFO] [GraphCanvas] Node clicked { node_id: "project-1", node_type: "project", node_name: "电商平台重构" }
[2026-05-02T10:30:00.001Z] [INFO] [AppContext] Node selected { node_id: "project-1" }
[2026-05-02T10:30:00.002Z] [INFO] [DetailPanel] DetailPanel rendering: node selected { node_id: "project-1", node_type: "project", node_name: "电商平台重构" }
```

## 拓展建议

未来可以考虑：

1. **日志收集** - 集成 Sentry 或 Datadog 等日志平台
2. **日志分析** - 添加日志查询和过滤功能
3. **性能监控** - 基于日志数据建立性能监控看板
4. **用户行为分析** - 利用日志分析用户使用习惯
