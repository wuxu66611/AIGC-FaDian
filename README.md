# 多模态 AIGC 内容可控生成平台 (Controllable AIGC)

面向韩国学生与创作者的专业级可控式图文生成系统，提供精准、稳定且符合用户预期的生成结果。

## 项目核心定位

解决当前 AIGC 领域的三大核心痛点：
- **不可控性**：AI 生成内容难以精确控制
- **风格混乱**：艺术风格不统一、跨批次效果差异大
- **一致性差**：同一角色/场景多次生成形象漂移

## 核心功能

1. **文本到韩式风格视觉内容可控生成**
   - K-style (韩国传统风格)
   - 爱豆风 (韩国偶像团体视觉风格)
   - 简约韩系 (现代韩国设计风格)

2. **文本与参考图协同生成**
   - Style Transfer (精确风格迁移)
   - Content Preserving Generation (内容保持)

3. **智能提示词优化系统 (Prompt Engineering)**
   - 自动优化、扩展与结构化处理

4. **生成结果一致性控制机制**
   - LoRA (Low-Rank Adaptation)
   - ControlNet (精确空间控制)
   - IP-Adapter (图像提示适配器)

## 界面特性

- 符合韩国用户审美习惯的 UI 设计
- 韩文 / 英文双语支持
- 作品管理：保存、下载、分享生成结果

## 技术栈

- React 18 + TypeScript
- Vite
- CSS3 (响应式设计)

## 安装和运行

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 构建生产版本
npm run build
```

## 项目结构

```
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   └── index.css
├── push-to-github.ps1   # 一键上传 GitHub 脚本
└── README.md
```

## 将项目上传到 GitHub

### 方法一：使用一键脚本（推荐）

1. **安装 Git**（如果尚未安装）：访问 <https://git-scm.com/download/win> 下载并安装
2. **在 GitHub 创建空仓库**：访问 <https://github.com/new>，输入仓库名（如 `AIGCFaDian`），不要勾选任何初始化文件
3. **运行脚本**：在项目目录下，右键选择"使用 PowerShell 运行" `push-to-github.ps1`，或在 PowerShell 中执行：
   ```powershell
   .\push-to-github.ps1
   ```

### 方法二：手动操作（在 PowerShell 或 CMD 中执行）

```powershell
# 进入项目目录
cd g:\123\AIGCFaDian\AIGCFaDian

# 初始化 Git 仓库
git init

# 配置用户信息（首次使用需要）
git config --global user.name "你的GitHub用户名"
git config --global user.email "你的GitHub邮箱"

# 添加所有文件并提交
git add .
git commit -m "Initial commit: 多模态AIGC内容可控生成平台"

# 设置默认分支
git branch -M main

# 关联远程仓库（请将 URL 替换为你自己的仓库地址）
git remote add origin https://github.com/你的用户名/AIGCFaDian.git

# 推送到 GitHub
git push -u origin main
```

## 注意事项

- 首次推送时，GitHub 可能需要 Personal Access Token（PAT）作为密码进行身份验证
- 在 GitHub 设置中生成 PAT：Settings → Developer settings → Personal access tokens
