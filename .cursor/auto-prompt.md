# 自动提示词配置

本文档定义了不同场景下的自动提示词，AI 会根据用户输入自动应用。

## 使用方式

在 Cursor 中，你只需要描述需求，AI 会自动：
1. **识别你的角色**（产品经理/架构师/开发人员）
2. **应用相应的提示词模板**
3. **按照规范流程执行**

### 🎯 完整流程模式（推荐）⭐

**从需求开始提问时，AI 会自动执行完整流程**，无需分阶段输入：

1. 产品经理阶段：生成 OpenSpec 提案
2. 架构师阶段：生成 Spec Kit 规范（自动执行）
3. 开发人员阶段：生成代码（自动执行）

你只需要描述需求，AI 会自动完成三个阶段的工作！

## 示例对话

### 示例 1：从需求开始（自动执行完整流程）⭐ 推荐

**你**：我想实现文件上传功能，支持拖拽和多文件选择，文件大小限制 500MB

**AI 自动响应**：
```
检测到从需求开始的完整开发流程。我将自动执行三个阶段：

[阶段一] 产品经理 - 生成 OpenSpec 提案
✓ 正在分析需求，拆分为 Epic、Feature、User Story...
✓ 已创建 openspec/changes/file-upload-proposal/proposal.md
✓ 已创建 openspec/changes/file-upload-proposal/api-contract-draft.yml

[阶段二] 架构师 - 生成 Spec Kit 规范（自动执行）
✓ 正在读取 OpenSpec 提案...
✓ 已创建 spec-kit/domains/{domain}/api-contracts.yml
✓ 已创建 spec-kit/domains/{domain}/component-rules.yml
✓ 已创建 spec-kit/domains/{domain}/data-models.ts
✓ 已更新 .cursor/rules.mdc

[阶段三] 开发人员 - 生成代码（自动执行）
✓ 正在读取 Spec Kit 规范...
✓ 已创建 src/domains/{domain}/components/{ComponentName}.tsx
✓ 已创建 src/domains/{domain}/api/{resource}.ts
✓ 已创建相关类型定义、Hook、测试文件

完成！所有文件已根据规范生成。
```

### 示例 2：规范评审（分阶段模式）

**你**：评审一下文件上传的提案，生成详细规范

**AI 自动响应**：
```
检测到架构评审需求。作为架构师，我将：
1. 读取 openspec/changes/file-upload-proposal/ 中的提案
2. 生成详细的 Spec Kit 规范到 spec-kit/domains/{domain}/
3. 参考 agents/prompt-templates/architect.md

正在读取提案文件...
```

### 示例 3：代码实现（分阶段模式）

**你**：创建文件上传组件

**AI 自动响应**：
```
检测到开发需求。作为前端开发工程师，我将：
1. 读取 spec-kit/domains/{domain}/component-rules.yml
2. 读取 spec-kit/domains/{domain}/api-contracts.yml
3. 根据规范生成组件代码
4. 参考 agents/prompt-templates/frontend-developer.md

正在读取规范文件...
[如果规范不存在，会提示先完成架构师阶段]
```

## 关键词映射

### 完整流程模式触发词（推荐）⭐
- **需求、PRD、功能、要实现、新功能、开发、实现**
- **注意**：这些关键词会触发完整流程（三个阶段自动执行）

### 分阶段模式触发词

#### 产品经理模式
- 仅当明确说"生成提案"、"创建 OpenSpec"时

#### 架构师模式
- 评审、规范、架构、技术方案、细化、设计规范

#### 开发人员模式
- 创建、实现、开发、生成代码、组件、API、Hook
- **注意**：如果规范已存在，会直接生成代码；如果不存在，会提示先完成规范阶段

## 强制规范检查

AI 在生成代码前会**自动检查**：
1. 是否存在 Spec Kit 规范文件
2. 规范文件是否完整
3. 是否使用了正确的模板

如果规范文件不存在，AI 会**自动提示**用户先完成相应阶段的工作。

## 完整流程详细说明

详细的工作流定义见：
- `.cursor/complete-workflow.md` - 完整流程详细说明
- `.cursor/workflow-context.mdc` - 工作流上下文
