# AI 协作工作流程指南

基于文章理念，为这个项目设计的完整 AI 开发治理体系。

## 核心原则

1. **git worktree 并行赛马** - 隔离的并行开发环境
2. **Trunk-Based Development** - 小步快跑，快速合并
3. **Feature Flags 风险控制** - 部署与发布解耦
4. **多层回滚体系** - 安全网保障

---

## 1. 环境配置

### 初始化 Git 仓库
项目已初始化 Git 并采用 `main` 作为主干分支。

### 脚本位置
- `scripts/create-worktree.ps1` - 创建 worktree
- `scripts/cleanup-worktrees.ps1` - 清理已合并 worktree

---

## 2. 日常开发流程

### 场景 A：开发新功能（推荐流程）

#### 步骤 1：创建隔离的 Worktree
```powershell
# 在项目根目录执行
.\scripts\create-worktree.ps1 <功能名称> [基准分支] [AI Agent]

# 示例
.\scripts\create-worktree.ps1 add-search-feature main claude
```

这会在项目同级目录创建 `project-graph-v3-add-search-feature` 文件夹，自动：
- 创建 `feat/add-search-feature` 分支
- 生成 `TASK.md` 任务契约文件

#### 步骤 2：编辑任务契约
进入新创建的 worktree 目录，编辑 `TASK.md`，明确：
- 目标
- 关键需求
- 验收标准

#### 步骤 3：AI 开发
使用 AI 在 worktree 中开发，遵循：
- **原子化提交** - 一个提交只做一件事
- **小步快跑** - 频繁提交，每提交不超过 200 行

提交信息规范：
```
feat: 添加搜索功能 UI
refactor: 优化搜索算法性能
test: 为搜索功能添加单元测试
```

#### 步骤 4：使用 Feature Flag 包裹
如果是高风险功能，使用 feature flag：
```typescript
import { featureFlags } from '../utils/featureFlags';

if (featureFlags.isFeatureEnabled('new-search')) {
  // 新功能代码
} else {
  // 原有功能代码
}
```

在 `src/utils/featureFlags.ts` 的 `DEFAULT_FLAGS` 中添加新 flag：
```typescript
export const DEFAULT_FLAGS: FeatureFlagConfig = {
  // ...
  'new-search': false,  // 默认关闭
};
```

#### 步骤 5：合并回主干
功能完成后，合并回 `main`：
```powershell
# 回到主项目目录
git merge feat/add-search-feature

# 推送到远程
git push
```

#### 步骤 6：清理 Worktree
```powershell
.\scripts\cleanup-worktrees.ps1
```

---

### 场景 B："赛马"策略 - 并行探索多种方案

#### 步骤 1：创建多个 Worktrees
```powershell
# 方案 1：性能优先
.\scripts\create-worktree.ps1 search-performance main claude

# 方案 2：代码质量优先
.\scripts\create-worktree.ps1 search-quality main gpt-4

# 方案 3：用户体验优先
.\scripts\create-worktree.ps1 search-ux main gemini
```

#### 步骤 2：在每个 Worktree 中分配差异化任务
分别编辑每个 worktree 中的 `TASK.md`：

**search-performance/TASK.md：**
```
## Key Requirements
- 搜索响应时间 < 100ms
- 使用索引优化
- 最小化内存占用
```

**search-quality/TASK.md：**
```
## Key Requirements
- 完整的 TypeScript 类型
- 单元测试覆盖率 > 90%
- 遵循 ESLint 规范
```

**search-ux/TASK.md：**
```
## Key Requirements
- 模糊搜索支持
- 搜索历史记录
- 键盘快捷键支持
```

#### 步骤 3：并行开发，监督对比
- 同时打开多个工作区
- 对比不同方案的实现
- 选择最佳方案，或整合各方案优点

#### 步骤 4：整合与清理
选择最佳方案作为基础，整合其他方案的优点，最后清理其他 worktree。

---

## 3. 回滚体系

### 第一层：Feature Flag - 瞬时业务回滚

**使用场景**：新功能在生产环境出问题

**操作**：
1. 打开页面右下角的 Feature Flag 面板
2. 关闭有问题的功能开关
3. 页面自动刷新，立即回退到旧实现

**优点**：
- 无需重新部署
- 用户几乎无感知
- 秒级回滚

---

### 第二层：原子化提交 + git revert - 精准代码回滚

**使用场景**：在合并后发现某个提交引入 bug

**前提**：提交必须是原子化的（一个提交只做一件事）

**操作**：
```powershell
# 找到有问题的提交 hash
git log --oneline

# 创建反向提交，撤销该变更
git revert <commit-hash>

# 推送修复
git push
```

**优点**：
- 保留完整历史
- 精准撤销，不影响其他提交
- 可追踪

---

### 第三层：Worktree - 无害化实验（预回滚）

**使用场景**：AI 实验失败，代码被搞乱

**操作**：
```powershell
# 直接删除 worktree 和分支，无需回滚
git worktree remove ../project-graph-v3-failed-experiment
git branch -D feat/failed-experiment
```

**优点**：
- 失败成本为零
- 从不污染主干历史
- 无畏探索

---

## 4. Feature Flags 使用指南

### 开发新功能时

1. **在代码中使用**：
```typescript
import { featureFlags } from './utils/featureFlags';

function MyComponent() {
  if (featureFlags.isFeatureEnabled('my-new-feature')) {
    return <NewFeatureComponent />;
  }
  return <OldFeatureComponent />;
}
```

2. **在 DEFAULT_FLAGS 中注册**（`src/utils/featureFlags.ts`）：
```typescript
export const DEFAULT_FLAGS: FeatureFlagConfig = {
  // ...
  'my-new-feature': false,  // 默认关闭
};
```

3. **测试时**：
   - 打开页面右下角的 Feature Flag 面板
   - 开启对应 flag，测试新功能
   - 关闭 flag，验证回退场景

4. **发布时**：
   - 代码先合并到 main（flag 保持 false）
   - 部署到生产
   - 在生产环境小范围开启测试
   - 确认稳定后，设为 true，或移除 flag

---

## 5. Git 提交规范

遵循 **Conventional Commits**：

```
<type>(<scope>): <subject>

类型:
- feat: 新功能
- fix: 修复
- refactor: 重构
- test: 测试
- docs: 文档
- style: 格式
- chore: 构建/工具
```

**关键原则**：
- ✅ 一个提交只做一件事
- ✅ 每个提交都可以独立编译通过测试
- ✅ 提交描述清晰说明意图

---

## 6. 最佳实践检查清单

开始一个新任务前：

- [ ] 使用 `create-worktree.ps1` 创建隔离环境
- [ ] 编辑 `TASK.md` 明确任务目标和验收标准
- [ ] 对于高风险功能，规划使用 Feature Flag

开发过程中：

- [ ] 保持原子化提交，每个提交 < 200 行
- [ ] 频繁提交，不要攒大量变更
- [ ] 确保每个提交都能通过 `npm run lint` 和 `npm run typecheck`

合并前：

- [ ] 运行完整测试 `npm run build`
- [ ] 代码审查聚焦于逻辑、意图和安全性
- [ ] 确认 Feature Flag（如使用）已正确设置

合并后：

- [ ] 使用 `cleanup-worktrees.ps1` 清理
- [ ] 在生产环境逐步开启 Feature Flag（如适用）

---

## 7. 工作流总结

这套系统将 AI 的能力关进笼子，同时释放其创造力：

1. **Worktree** - 物理隔离，并行赛马
2. **TBD** - 小步快跑，快速反馈
3. **Feature Flag** - 风险隔离，瞬时回滚
4. **多层回滚** - 纵深防御，安全可靠

记住：**我们不是让 AI 写代码，而是让 AI 帮我们探索更多可能性，最终由人类做决策。**

