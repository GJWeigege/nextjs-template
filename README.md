# 项目开发规范模板

这是一个基于 **OpenSpec** 和 **Spec Kit** 规范的项目开发模板，用于规范化和标准化前端项目的开发流程。

## 核心特性

- 📋 **规范驱动开发**：所有代码必须基于 OpenSpec 提案和 Spec Kit 规范生成
- 🤖 **AI 辅助开发**：自动识别开发角色，应用相应的提示词模板
- 🔄 **完整工作流**：从需求到代码的完整自动化流程
- 📁 **标准化结构**：统一的目录结构和文件组织规范
- 📦 **包管理器规范**：强制使用 pnpm，确保依赖管理一致性

## 开发流程

### 三阶段开发流程

1. **产品经理阶段**：将需求转化为 OpenSpec 提案
2. **架构师阶段**：将提案细化为 Spec Kit 规范
3. **开发人员阶段**：根据规范生成代码

### 自动工作流识别

AI 会根据你的输入自动识别角色并应用相应的提示词：

- 描述需求 → 自动进入产品经理模式
- 提到评审/规范 → 自动进入架构师模式
- 要求创建/实现 → 自动进入开发人员模式

详细说明见 `agents/AGENTS.md` 和 `.cursor/workflow-context.mdc`

## 目录结构

```
.
├── agents/                    # AI 角色提示词模板
│   ├── AGENTS.md             # AI 协作规范
│   └── prompt-templates/     # 各角色的提示词模板
├── .cursor/                  # Cursor IDE 配置
│   ├── commands.json         # 自定义指令
│   ├── rules.mdc            # 项目级开发规则
│   ├── workflow-context.mdc  # 工作流上下文
│   ├── specs/               # 技术规范文档
│   └── templates/           # 代码模板
├── openspec/                 # OpenSpec 提案目录
│   └── changes/             # 变更提案
├── spec-kit/                # Spec Kit 规范目录
│   ├── domains/             # 业务域规范
│   └── shared/              # 共享规范
└── src/                     # 源代码目录
    ├── domains/             # 业务域代码
    └── shared/              # 共享代码
```

## 快速开始

### 1. 环境要求

- **Node.js**: >= 20.0.0 < 21.0.0（推荐使用 20.18.0）
- **pnpm**: >= 9.0.0 < 10.0.0（推荐使用 9.0.0）

> **重要**：本项目强制使用 pnpm 作为包管理器，不支持 npm 或 yarn。

### 2. 安装 pnpm（如果未安装）

```bash
# 使用 npm 全局安装 pnpm
npm install -g pnpm@9.0.0

# 或使用 corepack（Node.js 16.13+ 自带）
corepack enable
corepack prepare pnpm@9.0.0 --activate
```

### 3. 初始化项目

```bash
# 复制模板到新项目
cp -r content-template your-project-name
cd your-project-name

# 使用 nvm 切换到指定 Node.js 版本（如果使用 nvm）
nvm use

# 安装依赖（必须使用 pnpm）
pnpm install
```

### 2. 配置项目

- 修改 `package.json` 中的项目名称、版本和描述
- 修改 `.cursorrules` 中的项目名称和描述
- 根据项目需求添加依赖（如 UI 库、状态管理、图表库等）
- 配置环境变量（如需要，创建 `.env.local` 文件）

### 4. 配置项目

- 修改 `package.json` 中的项目名称、版本和描述
- 修改 `.cursorrules` 中的项目名称和描述
- 根据项目需求添加依赖（如 UI 库、状态管理、图表库等）
- 配置环境变量（如需要，创建 `.env.local` 文件）

### 5. 验证安装

```bash
# 运行开发服务器
pnpm dev

# 或运行类型检查
pnpm type-check

# 或构建项目
pnpm build
```

### 6. 开始开发

参考 `EXAMPLES.md` 查看使用示例。

## 使用指南

### 常用命令

```bash
# 开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 启动生产服务器
pnpm start

# 代码检查
pnpm lint

# TypeScript 类型检查
pnpm type-check
```

## 发布方式

### 作为模板使用（推荐）

**`content-template` 是一个项目模板，主要用于作为其他项目的起始模板**，不需要实际运行或发布。

使用方式：
1. 复制整个模板目录到新项目
2. 修改项目配置（`package.json`、`.cursorrules` 等）
3. 在新项目中开始开发

### 如果需要展示或演示

如果需要在模板中添加示例页面并展示，有两种方式：

#### 方式 1：静态导出（适合纯展示）

1. 在 `next.config.mjs` 中取消注释静态导出配置：
```javascript
output: 'export',
images: {
  unoptimized: true,
},
```

2. 构建静态文件：
```bash
pnpm build
```

3. 生成的静态文件在 `out/` 目录，可以部署到任何静态托管服务（如 GitHub Pages、Vercel、Netlify 等）

#### 方式 2：服务端模式（适合需要 API 或 SSR）

1. 保持默认配置（不启用静态导出）
2. 构建并启动服务：
```bash
pnpm build
pnpm start
```

3. 需要 Node.js 运行环境，可以部署到支持 Node.js 的平台（如 Vercel、Railway、Heroku 等）

### 当前模板状态

**当前模板没有实际的页面代码**，只有：
- 开发规范和提示词模板
- 目录结构示例
- HTTP 客户端示例（`src/shared/lib/http.ts`）

如果需要展示示例，需要先添加示例页面代码。

### 创建组件

```bash
/create:component [domain] [componentName]
```

示例：
```bash
/create:component content-library FileUploader
```

### 创建 API Service

```bash
/create:api-service [domain] [resource]
```

示例：
```bash
/create:api-service content-library files
```

### 生成规范

```bash
/generate:spec [proposalName]
```

### 代码审查

```bash
/review:code [filePath]
```

## 规范文件

- `agents/AGENTS.md` - AI 协作规范
- `.cursor/rules.mdc` - 项目级开发规则
- `.cursor/specs/` - 技术规范文档
- `EXAMPLES.md` - 使用示例

## 工作流说明

### 场景 1：新功能需求（完整流程）

当你描述一个新功能需求时，AI 会自动执行完整流程：

1. **产品经理阶段**：生成 OpenSpec 提案
2. **架构师阶段**：生成 Spec Kit 规范（自动执行）
3. **开发人员阶段**：根据规范生成代码（自动执行）

### 场景 2：已有规范（直接开发）

如果规范文件已存在，AI 会直接根据规范生成代码。

### 场景 3：规范评审

当你提到"评审"、"规范"、"架构"时，AI 会自动进入架构师模式。

## 注意事项

1. **包管理器**：必须使用 pnpm，不要使用 npm 或 yarn。如果使用其他包管理器，`preinstall` 脚本会阻止安装。
2. **Node.js 版本**：必须使用 Node.js 20.x 版本（推荐 20.18.0），可通过 `.nvmrc` 文件或 `nvm use` 命令切换。
3. **规范优先**：没有规范文件时，必须自动执行完整流程，不要直接生成代码
4. **自动检查**：在生成代码前，必须先检查规范文件是否存在
5. **模板使用**：必须使用 `.cursor/templates/` 中的模板
6. **类型安全**：所有代码必须包含完整的 TypeScript 类型定义

## 更多信息

- 详细使用示例：查看 `EXAMPLES.md`
- AI 协作规范：查看 `agents/AGENTS.md`
- 工作流说明：查看 `.cursor/workflow-context.mdc`

## 许可证

根据项目需要添加许可证信息。

