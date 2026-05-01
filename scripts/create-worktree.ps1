# 创建 git worktree 的 PowerShell 脚本
# 使用方法: .\scripts\create-worktree.ps1 <task-name> [base-branch] [ai-agent]
# 示例: .\scripts\create-worktree.ps1 read-receipt-perf-test main claude

param(
    [Parameter(Mandatory=$true)]
    [string]$TaskName,
    
    [string]$BaseBranch = "main",
    
    [string]$AiAgent = "claude"
)

# 获取仓库根目录
$RepoRoot = git rev-parse --show-toplevel
if (-not $RepoRoot) {
    Write-Error "错误: 不在 Git 仓库中"
    exit 1
}

$RepoName = Split-Path -Leaf $RepoRoot
$WorktreePath = Join-Path (Split-Path -Parent $RepoRoot) "${RepoName}-${TaskName}"

# 检查 worktree 目录是否已存在
if (Test-Path $WorktreePath) {
    Write-Error "错误: Worktree 路径 '$WorktreePath' 已存在"
    exit 1
}

Write-Host "正在为任务 '$TaskName' 创建 worktree，位置: '$WorktreePath'..."

# 创建 worktree
git worktree add -b "feat/$TaskName" $WorktreePath $BaseBranch

if ($LASTEXITCODE -ne 0) {
    Write-Error "创建 worktree 失败"
    exit 1
}

# 进入新目录并创建任务描述文件
Push-Location $WorktreePath

$TaskContent = @"
# Task: $TaskName

## Objective
[Describe the main goal for this worktree here.]

## AI Agent
$AiAgent

## Key Requirements
- Requirement 1
- Requirement 2
- Requirement 3

## Success Criteria
- [ ] All existing tests pass.
- [ ] New feature is fully tested.
- [ ] Code meets our style guide.

## Notes
- Created: $(Get-Date -Format "yyyy-MM-dd HH:mm:ss")
- Base branch: $BaseBranch
"@

$TaskContent | Out-File -FilePath "TASK.md" -Encoding utf8

Pop-Location

Write-Host "Worktree 创建成功！"
Write-Host "路径: $WorktreePath"
Write-Host "任务文件已创建: TASK.md。AI Agent '$AiAgent' 已准备就绪。"

