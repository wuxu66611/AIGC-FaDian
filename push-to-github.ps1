# ============================================================
# 项目一键上传到 GitHub 脚本 (PowerShell)
# 使用方法: 右键 -> 使用 PowerShell 运行，或在 PowerShell 中执行
#          .\push-to-github.ps1
# ============================================================

# 配置参数 - 使用前请修改以下内容
$GITHUB_USERNAME = "YourGitHubUsername"      # 你的 GitHub 用户名
$REPO_NAME      = "AIGCFaDian"              # 仓库名称
$COMMIT_MESSAGE = "Initial commit: 多模态AIGC内容可控生成平台"
$BRANCH_NAME    = "main"

# ============================================================
# 检测 Git 是否安装
# ============================================================
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  1/5  检查 Git 安装状态" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

try {
    $gitVersion = git --version 2>$null
    if ($gitVersion) {
        Write-Host "[OK] $gitVersion 已安装" -ForegroundColor Green
    } else {
        throw "Git 未安装"
    }
} catch {
    Write-Host "[错误] Git 未安装！请先访问 https://git-scm.com/download/win 下载并安装 Git。" -ForegroundColor Red
    Write-Host "安装完成后请重新运行此脚本。" -ForegroundColor Red
    Read-Host "按回车键退出"
    exit 1
}

# ============================================================
# 检测 GitHub 凭据
# ============================================================
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  2/5  检查 GitHub 配置" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

$gitUser  = git config --global user.name 2>$null
$gitEmail = git config --global user.email 2>$null

if (-not $gitUser -or -not $gitEmail) {
    Write-Host "[提示] Git 用户名/邮箱尚未配置。" -ForegroundColor Yellow
    $inputUser  = Read-Host "请输入你的 GitHub 用户名 (显示在 commit 中)"
    $inputEmail = Read-Host "请输入你的 GitHub 邮箱"
    git config --global user.name $inputUser
    git config --global user.email $inputEmail
    Write-Host "[OK] Git 配置已保存" -ForegroundColor Green
} else {
    Write-Host "[OK] 当前 Git 用户: $gitUser <$gitEmail>" -ForegroundColor Green
}

# ============================================================
# 初始化仓库
# ============================================================
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  3/5  初始化 Git 仓库" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

if (-not (Test-Path ".git")) {
    git init
    Write-Host "[OK] Git 仓库已初始化" -ForegroundColor Green
} else {
    Write-Host "[提示] 仓库已存在，跳过初始化" -ForegroundColor Yellow
}

# 设置默认分支
git branch -M $BRANCH_NAME

# ============================================================
# 添加文件并提交
# ============================================================
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  4/5  添加文件并提交" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

git add .
git commit -m $COMMIT_MESSAGE
Write-Host "[OK] 已提交到本地仓库" -ForegroundColor Green

# ============================================================
# 推送至 GitHub
# ============================================================
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  5/5  推送到 GitHub 远程仓库" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

$existingRemote = git remote get-url origin 2>$null

if ($existingRemote) {
    Write-Host "[提示] 已存在远程仓库: $existingRemote" -ForegroundColor Yellow
    $choice = Read-Host "是否使用现有远程仓库？(Y/N)"
    if ($choice -ne "Y" -and $choice -ne "y") {
        Write-Host "[提示] 请先在 GitHub 上创建一个空仓库: https://github.com/new" -ForegroundColor Yellow
        $newRemote = Read-Host "请输入新仓库的 HTTPS 地址 (例如: https://github.com/用户名/AIGCFaDian.git)"
        git remote set-url origin $newRemote
    }
} else {
    Write-Host ""
    Write-Host "=== 重要：请先在 GitHub 上创建空仓库 ===" -ForegroundColor Yellow
    Write-Host "1. 访问: https://github.com/new"
    Write-Host "2. Repository name 填写: $REPO_NAME"
    Write-Host "3. 不要勾选 README、.gitignore、LICENSE"
    Write-Host "4. 点击 Create repository"
    Write-Host "5. 复制页面中显示的 HTTPS 地址" -ForegroundColor Yellow
    Write-Host ""
    $repoUrl = Read-Host "请粘贴你创建的仓库 HTTPS 地址 (例如: https://github.com/用户名/AIGCFaDian.git)"

    if (-not $repoUrl) {
        Write-Host "[错误] 未提供仓库地址，退出" -ForegroundColor Red
        exit 1
    }

    git remote add origin $repoUrl
}

Write-Host ""
Write-Host "正在推送到 GitHub..." -ForegroundColor Cyan
git push -u origin $BRANCH_NAME

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "  [成功] 项目已上传到 GitHub！" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "[提示] 如果推送失败，请确保:" -ForegroundColor Yellow
    Write-Host "  1. 已在 GitHub 创建好空仓库"
    Write-Host "  2. 已配置 GitHub Token 或登录凭据"
    Write-Host "  3. 网络可以访问 GitHub"
}

Write-Host ""
Read-Host "按回车键退出"
