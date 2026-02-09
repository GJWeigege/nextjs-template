# 完整开发流程自动执行

## 概述

当用户从需求开始提问时，AI 会自动执行完整的三阶段开发流程，无需用户分阶段输入。

## 触发条件

用户输入包含以下关键词时，自动进入完整流程模式：
- 需求、要实现、开发、实现、功能、PRD
- 例如："我想实现文件上传功能"

## 自动执行流程

### 阶段一：产品经理 - 生成 OpenSpec 提案

**自动执行**：
1. 分析需求，识别核心业务域
2. 将需求拆分为 Epic → Feature → User Story
3. 生成 `openspec/changes/{proposal-id}/proposal.md`
4. 生成 `openspec/changes/{proposal-id}/api-contract-draft.yml`

**参考文件**：
- `agents/prompt-templates/product-manager.md`

### 阶段二：架构师 - 生成 Spec Kit 规范（自动执行）

**无需用户再次输入，自动执行**：
1. 读取刚生成的 OpenSpec 提案
2. 生成 `spec-kit/domains/{domain}/api-contracts.yml`
3. 生成 `spec-kit/domains/{domain}/component-rules.yml`
4. 生成 `spec-kit/domains/{domain}/data-models.ts`
5. 更新 `.cursor/rules.mdc` 的"本次开发特别规则"

**参考文件**：
- `agents/prompt-templates/architect.md`
- `spec-kit/shared/architecture.yml`

### 阶段三：开发人员 - 生成代码（自动执行）

**无需用户再次输入，自动执行**：
1. 读取刚生成的 Spec Kit 规范
2. 根据 `component-rules.yml` 生成组件代码
3. 根据 `api-contracts.yml` 生成 API Service
4. 根据 `data-models.ts` 生成类型定义
5. 生成 Hook、测试文件、Storybook 文档

**参考文件**：
- `agents/prompt-templates/frontend-developer.md`
- `.cursor/templates/` 中的模板

## 执行示例

### 用户输入
```
我想实现文件上传功能，支持拖拽和多文件选择，文件大小限制 500MB
```

### AI 自动执行流程

```
[阶段一] 产品经理 - 生成 OpenSpec 提案
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✓ 分析需求中...
✓ 已创建 openspec/changes/file-upload-proposal/proposal.md
  - Epic: 内容库管理
  - Feature: 文件上传
  - User Story: 作为内容管理员，我希望能够上传文件...
✓ 已创建 openspec/changes/file-upload-proposal/api-contract-draft.yml
  - POST /api/v1/content/upload
  - 权限: content:file:upload

[阶段二] 架构师 - 生成 Spec Kit 规范（自动执行）
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✓ 读取 OpenSpec 提案中...
✓ 已创建 spec-kit/domains/{domain}/api-contracts.yml
  - 完整的 API 接口定义
  - 请求/响应 Schema
  - 错误码定义
✓ 已创建 spec-kit/domains/{domain}/component-rules.yml
  - FileUploader 组件规则
  - Props 定义
  - 样式规范
✓ 已创建 spec-kit/domains/{domain}/data-models.ts
  - FileUploadRequest 类型
  - FileUploadResponse 类型
  - Zod 验证规则
✓ 已更新 .cursor/rules.mdc

[阶段三] 开发人员 - 生成代码（自动执行）
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✓ 读取 Spec Kit 规范中...
✓ 已创建 src/domains/{domain}/components/{ComponentName}.tsx
  - 根据 component-rules.yml 生成
  - 包含完整的类型定义
  - 权限检查集成（如需要）
✓ 已创建 src/domains/{domain}/api/{resource}.ts
  - 根据 api-contracts.yml 生成
  - 使用项目指定的 HTTP 客户端
✓ 已创建 src/domains/{domain}/hooks/use{Resource}.ts
  - 状态管理
  - 错误处理
✓ 已创建 src/domains/{domain}/types/{resource}.ts
  - 类型定义
✓ 已创建 FileUploader.test.tsx
✓ 已创建 FileUploader.stories.tsx

✅ 完成！所有文件已根据规范生成。
```

## 关键特性

1. **自动执行**：三个阶段自动连续执行，无需用户分阶段输入
2. **规范驱动**：每个阶段都基于前一个阶段的输出
3. **完整性检查**：确保所有必要的文件都被创建
4. **规范符合性**：生成的代码严格遵循 Spec Kit 规范

## 与分阶段模式的区别

### 完整流程模式（推荐）
- 用户：描述需求
- AI：自动执行三个阶段
- 结果：直接得到可用的代码

### 分阶段模式
- 用户：描述需求
- AI：只执行产品经理阶段
- 用户：说"评审提案，生成规范"
- AI：执行架构师阶段
- 用户：说"创建组件"
- AI：执行开发人员阶段

## 注意事项

1. **规范文件检查**：如果某个阶段的输出不完整，下一阶段会提示
2. **错误处理**：如果某个阶段失败，会停止流程并提示用户
3. **文件覆盖**：如果文件已存在，会提示用户确认是否覆盖

## 最佳实践

1. **详细描述需求**：提供越详细的需求，生成的规范越准确
2. **明确业务域**：如果涉及多个业务域，AI 会自动识别
3. **检查生成结果**：虽然流程自动执行，但建议检查生成的规范文件

