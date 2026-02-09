# 使用示例

## 快速示例

### 创建组件

```
/create:component [domain] [componentName]
```

示例：
```
/create:component content FileUploader
```

### 创建 API Service

```
/create:api-service [domain] [resource]
```

示例：
```
/create:api-service content files
```

### 创建 Hook

```
/create:hook [hookName]
```

示例：
```
/create:hook useFiles
```

### 代码审查

```
/review:code [filePath]
```

示例：
```
/review:code src/domains/content/components/FileUploader.tsx
```

## 开发流程示例

### 1. 产品经理阶段

**场景**：描述一个新功能需求

```
根据以下需求生成 OpenSpec 提案：

[粘贴 PRD 内容或描述需求]
```

AI 会自动：
1. 分析需求，识别业务域
2. 生成 OpenSpec 提案（`openspec/changes/{proposal-id}/proposal.md`）
3. 生成 API 接口契约草案（`openspec/changes/{proposal-id}/api-contract-draft.yml`）

### 2. 架构师阶段

**场景**：评审提案并生成规范

```
根据评审意见，生成详细的 Spec Kit 规范：
1. API 需要增加参数验证
2. 组件需要遵循设计系统规范
```

AI 会自动：
1. 读取 OpenSpec 提案
2. 生成 Spec Kit 规范文件：
   - `spec-kit/domains/{domain}/api-contracts.yml`
   - `spec-kit/domains/{domain}/component-rules.yml`
   - `spec-kit/domains/{domain}/data-models.ts`
3. 更新 `.cursor/rules.mdc` 的"本次开发特别规则"部分

### 3. 开发阶段

**场景**：根据规范生成代码

```
/create:component [domain] [ComponentName]
```

AI 会自动：
1. 读取 Spec Kit 规范文件
2. 根据规范生成组件代码
3. 生成相关的 API Service、Hook、类型定义
4. 生成测试文件和 Storybook 文档

### 4. 审查阶段

**场景**：代码审查

```
/review:code src/domains/{domain}/components/{ComponentName}.tsx
```

AI 会自动：
1. 检查业务逻辑正确性
2. 检查规范符合性
3. 检查性能优化
4. 检查安全性

## 完整流程示例

### 示例 1：实现文件上传功能

**步骤 1：描述需求**
```
我想实现文件上传功能，支持拖拽和多文件选择，文件大小限制 500MB
```

AI 自动执行：
- [阶段一] 产品经理：生成 OpenSpec 提案
- [阶段二] 架构师：生成 Spec Kit 规范（自动执行）
- [阶段三] 开发人员：根据规范生成代码（自动执行）

**步骤 2：查看生成的文件**
- `openspec/changes/file-upload-proposal/proposal.md`
- `openspec/changes/file-upload-proposal/api-contract-draft.yml`
- `spec-kit/domains/content/api-contracts.yml`
- `spec-kit/domains/content/component-rules.yml`
- `spec-kit/domains/content/data-models.ts`
- `src/domains/content/components/FileUploader.tsx`
- `src/domains/content/api/files.ts`
- `src/domains/content/hooks/useFileUpload.ts`

### 示例 2：参考现有代码实现类似功能

**场景**：参考其他项目的功能

```
参考 @other-project 里的 /admin/home 页面功能，请实现一下
```

AI 自动执行：
1. 分析参考代码的功能
2. 提取核心需求
3. 如果规范文件不存在，自动执行完整流程
4. 如果规范文件已存在，直接根据规范生成代码

## 提示

- 开发前先查看 `spec-kit/domains/{domain}/` 下的规范文件
- 使用 `/create:component` 等指令快速生成代码
- 生成后使用 `/review:code` 进行代码审查
- 逐步细化功能，不要一次性要求太多
- 如果规范文件不存在，AI 会自动执行完整流程

## 常见问题

### Q: 如何知道应该使用哪个业务域（domain）？

A: 根据功能所属的业务模块确定。例如：
- 文件管理 → `content`
- 用户管理 → `user`
- 权限管理 → `rbac`

### Q: 如果规范文件已存在，还需要执行完整流程吗？

A: 不需要。如果规范文件已存在，AI 会直接根据规范生成代码。

### Q: 如何修改已生成的规范？

A: 直接编辑 `spec-kit/domains/{domain}/` 下的规范文件，然后重新生成代码。
