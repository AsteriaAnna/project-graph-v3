# 清理已合并 worktree 的 PowerShell 脚本
# 使用方法: .\scripts\cleanup-worktrees.ps1

Write-Host "正在清理已合并的 worktree..."

# 获取主分支名称（main 或 master）
$MainBranch = git symbolic-ref refs/remotes/origin/HEAD 2>$null
if ($MainBranch) {
    $MainBranch = $MainBranch -replace '^refs/remotes/origin/', ''
} else {
    # 如果没有远程 HEAD，尝试检查本地 main 或 master
    if (git rev-parse --verify main 2>$null) {
        $MainBranch = "main"
    } elseif (git rev-parse --verify master 2>$null) {
        $MainBranch = "master"
    } else {
        Write-Error "无法确定主分支"
        exit 1
    }
}

Write-Host "主分支: $MainBranch"

# 获取所有 worktree
$Worktrees = git worktree list

foreach ($Line in $Worktrees) {
    # 解析 worktree 信息
    if ($Line -match '^(\S+)\s+([a-f0-9]+)\s+\[([^\]]+)\]') {
        $WorktreePath = $matches[1]
        $Commit = $matches[2]
        $BranchName = $matches[3]

        # 跳过主工作区
        if ($BranchName -eq $MainBranch) {
            continue
        }

        # 检查分支是否已合并到主分支
        $IsMerged = git branch --merged $MainBranch | Select-String "^\s*$([regex]::Escape($BranchName))$"
        
        if ($IsMerged) {
            Write-Host "`n发现已合并的 worktree: $WorktreePath (分支: $BranchName)"
            
            $Confirm = Read-Host "是否删除此 worktree? (y/n)"
            if ($Confirm -eq 'y' -or $Confirm -eq 'Y') {
                Write-Host "正在删除 worktree: $WorktreePath"
                git worktree remove $WorktreePath

                $DeleteLocal = Read-Host "是否删除本地分支 '$BranchName'? (y/n)"
                if ($DeleteLocal -eq 'y' -or $DeleteLocal -eq 'Y') {
                    git branch -d $BranchName
                    Write-Host "本地分支 '$BranchName' 已删除"
                }

                $DeleteRemote = Read-Host "是否删除远程分支 'origin/$BranchName'? (y/n)"
                if ($DeleteRemote -eq 'y' -or $DeleteRemote -eq 'Y') {
                    git push origin --delete $BranchName
                    Write-Host "远程分支 'origin/$BranchName' 已删除"
                }
            }
        }
    }
}

Write-Host "`n清理完成！"

