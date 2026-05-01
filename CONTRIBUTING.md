# AI 协作守则
在修改代码前，请遵循以下步骤：

1. **环境检查**：先运行 `npm run doctor -- --json`
2. **环境修复**：如果 `status` 不是 `OK`，按照 `suggestion` 修复
3. **开发循环**：
   - 实现功能
   - 运行 `npm run typecheck` 和 `npm run lint`
   - 只有错误时才运行 `npm run lint:fix`
4. **验证**：运行 `npm run build` 确保能正常构建
