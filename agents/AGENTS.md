# AI 协作规范

本文档定义了 AI 助手在项目开发中的协作规范和角色分工。

## 自动提示词机制

**重要**：AI 会根据你的输入自动识别角色并应用相应的提示词，你不需要手动指定角色。

- 描述需求 → 自动进入产品经理模式
- 提到评审/规范 → 自动进入架构师模式  
- 要求创建/实现 → 自动进入开发人员模式

详细说明见 `.cursor/auto-prompt.md` 和 `.cursor/workflow-context.mdc`

## 角色定义

### 1. 产品经理 (Product Manager)
**职责**: 提供需求文档、设计稿、PRD
**AI 辅助**:
- 自动解析 PRD，生成 OpenSpec 提案
- 将需求拆分为 Epic、Feature、User Story
- 生成 API 接口契约草案

**提示词模板**: `agents/prompt-templates/product-manager.md`

### 2. 架构师 (Architect)
**职责**: 评审技术方案、确认规范、细化架构
**AI 辅助**:
- 根据评审意见更新 OpenSpec
- 生成详细的 Spec Kit 规范文件
- 更新项目级开发规则

**提示词模板**: `agents/prompt-templates/architect.md`

### 3. 前端开发 (Frontend Developer)
**职责**: 实现功能、审查核心逻辑
**AI 辅助**:
- 根据 Spec Kit 规范生成组件代码
- 自动生成关联的 API Service、测试文件、Storybook
- 代码审查（业务逻辑、错误处理、性能）

**提示词模板**: `agents/prompt-templates/frontend-developer.md`

### 4. 后端开发 (Backend Developer)
**职责**: 实现 API、数据模型、业务逻辑
**AI 辅助**:
- 根据 API 契约生成路由代码
- 生成数据模型和数据库迁移
- API 文档生成

**提示词模板**: `agents/prompt-templates/backend-developer.md`

## 工作流程

### 阶段一：需求解析
1. 产品经理提供 PRD/设计稿
2. AI 执行：`openspec start-proposal "提案名称"`
3. AI 生成：
   - `openspec/changes/{proposal-id}/proposal.md`（需求文档）
   - `openspec/changes/{proposal-id}/api-contract-draft.yml`（API 草案）

### 阶段二：规范确认
1. 架构师评审 OpenSpec 提案
2. AI 执行：根据评审意见更新规范
3. AI 生成：
   - `spec-kit/domains/{domain}/api-contracts.yml`（完整 API 定义）
   - `spec-kit/domains/{domain}/component-rules.yml`（组件规则）
   - `.cursor/rules.mdc`（更新开发规则）

### 阶段三：开发实现
1. 开发人员输入指令：`/create:component [domain] [ComponentName]`
2. AI 执行：
   - 读取 `spec-kit/domains/{domain}/component-rules.yml`
   - 使用 `.cursor/templates/component.tsx.template`
   - 生成完整代码
3. AI 自动生成：
   - `src/domains/{domain}/components/{ComponentName}.tsx`
   - `src/domains/{domain}/components/{ComponentName}.test.tsx`
   - `src/domains/{domain}/components/{ComponentName}.stories.tsx`
   - `src/domains/{domain}/api/{resource}.ts`

## AI 指令系统

### 自定义指令
所有自定义指令定义在 `.cursor/commands.json`，包括：
- `/create:component` - 创建组件
- `/create:api` - 创建 API 路由
- `/create:hook` - 创建 Hook
- `/generate:spec` - 生成规范
- `/review:code` - 代码审查

### 指令执行流程
1. 解析指令参数
2. 读取相关规范文件（Spec Kit、OpenSpec）
3. 选择对应模板
4. 生成代码
5. 执行代码审查
6. 生成测试和文档

## 规范文件优先级

AI 在生成代码时，按以下优先级读取规范：

1. **最高优先级**: `spec-kit/domains/{domain}/component-rules.yml`
2. **高优先级**: `spec-kit/shared/architecture.yml`
3. **中优先级**: `.cursor/rules.mdc`
4. **低优先级**: `.cursor/specs/*.md`

## 代码生成规则

### 组件生成
- 必须包含 TypeScript 类型定义
- 必须集成权限检查（如需要）
- 必须遵循设计系统规范
- 必须生成对应的测试文件

### API Service 生成
- 必须使用 `@/shared/lib/http` 进行 HTTP 请求（或项目指定的 HTTP 客户端）
- 必须包含完整的类型定义
- 必须根据 API 契约实现所有接口
- 错误处理由 HTTP 客户端统一处理（或按项目规范处理）

### Hook 生成
- 必须包含权限检查逻辑（如需要）
- 必须包含错误处理
- 必须包含加载状态管理

## 审查要点

AI 在代码审查时，重点关注：

1. **业务逻辑正确性**
   - 是否符合需求
   - 边界条件处理
   - 异常场景处理

2. **错误处理**
   - 网络异常
   - 服务器错误
   - 权限不足
   - 用户友好的错误提示

3. **性能优化**
   - 大文件上传的内存管理
   - 列表虚拟滚动
   - 代码分割
   - 缓存策略

4. **安全性**
   - 权限校验
   - 输入验证
   - XSS 防护
   - CSRF 防护

