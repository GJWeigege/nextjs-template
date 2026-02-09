# 工作流强制执行规则

## 核心原则

**在生成任何代码前，必须先检查规范文件是否存在！**

## 检查流程

### 步骤 1：识别业务域

从用户需求中识别业务域（domain）：
- 根据项目定义的业务域进行识别
- 示例：`content` - 内容管理相关
- 示例：`user` - 用户管理相关
- 示例：`rbac` - 权限角色相关（如需要）
- 其他业务域

### 步骤 2：检查规范文件

检查 `spec-kit/domains/{domain}/` 目录下是否存在以下文件：
- `api-contracts.yml` - API 接口契约
- `component-rules.yml` - 组件开发规则
- `data-models.ts` - 数据模型和验证规则

### 步骤 3：执行相应流程

#### 情况 A：规范文件不存在

**自动执行完整流程**：

```
[阶段一] 产品经理 - 生成 OpenSpec 提案
  - 分析用户需求
  - 如果用户提到"参考"现有代码，先分析参考代码的功能
  - 生成 openspec/changes/{proposal-id}/proposal.md
  - 生成 openspec/changes/{proposal-id}/api-contract-draft.yml

[阶段二] 架构师 - 生成 Spec Kit 规范（自动执行）
  - 读取刚生成的 OpenSpec 提案
  - 生成 spec-kit/domains/{domain}/api-contracts.yml
  - 生成 spec-kit/domains/{domain}/component-rules.yml
  - 生成 spec-kit/domains/{domain}/data-models.ts
  - 更新 .cursor/rules.mdc

[阶段三] 开发人员 - 生成代码（自动执行）
  - 读取刚生成的 Spec Kit 规范
  - 根据规范生成组件、API Service、Hook、类型定义
  - 生成测试文件和 Storybook 文档
```

#### 情况 B：规范文件已存在

**直接进入开发人员模式**：

```
1. 读取 spec-kit/domains/{domain}/ 中的规范文件
2. 根据规范生成代码
3. 参考 agents/prompt-templates/frontend-developer.md
```

## 特殊场景处理

### 场景 1：用户说"参考现有代码实现"

**示例**：
```
参考 @content-web 里的 /admin/home 页面功能，请实现一下
```

**处理流程**：
1. 识别业务域：`admin`
2. 检查规范文件：`spec-kit/domains/admin/` 目录下是否存在规范文件
3. 如果不存在：
   - 分析参考代码的功能（读取 content-web 的代码）
   - 提取核心需求
   - 执行完整流程（产品经理 → 架构师 → 开发人员）
4. 如果存在：
   - 直接根据规范生成代码

### 场景 2：用户说"实现某个功能"

**示例**：
```
我想实现文件上传功能
```

**处理流程**：
1. 识别业务域：根据功能识别（如 `content`）
2. 检查规范文件：`spec-kit/domains/{domain}/` 目录下是否存在规范文件
3. 如果不存在：
   - 执行完整流程
4. 如果存在：
   - 直接根据规范生成代码

## 强制执行检查清单

在执行任何开发任务前，AI 必须：

- [ ] 识别业务域（domain）
- [ ] 检查规范文件是否存在
- [ ] 如果规范文件不存在，自动进入完整流程模式
- [ ] 如果规范文件已存在，直接根据规范生成代码
- [ ] 不要跳过任何阶段（除非规范文件已存在）

## 错误处理

如果 AI 直接生成代码而没有检查规范文件，应该：

1. **立即停止**代码生成
2. **提示用户**：规范文件不存在，需要先执行完整流程
3. **自动执行**完整流程（产品经理 → 架构师 → 开发人员）

## 示例对话

### 示例 1：规范文件不存在

**用户**：参考 @content-web 里的 /admin/home 页面功能，请实现一下

**AI**：
```
检测到要求实现功能。检查规范文件...
[检查中...] spec-kit/domains/admin/ 目录下规范文件不存在

将自动执行完整流程：

[阶段一] 产品经理 - 分析参考代码，提取需求，生成 OpenSpec 提案
  - 正在分析 content-web/src/app/admin/home 的功能...
  - 提取核心需求：首页展示、导航菜单、权限控制、搜索功能等
  - 生成 openspec/changes/admin-home-proposal/proposal.md
  - 生成 openspec/changes/admin-home-proposal/api-contract-draft.yml

[阶段二] 架构师 - 生成 Spec Kit 规范（自动执行）
  - 读取 OpenSpec 提案...
  - 生成 spec-kit/domains/admin/api-contracts.yml
  - 生成 spec-kit/domains/admin/component-rules.yml
  - 生成 spec-kit/domains/admin/data-models.ts

[阶段三] 开发人员 - 根据规范生成代码（自动执行）
  - 读取 Spec Kit 规范...
  - 生成 src/app/admin/home/page.tsx
  - 生成 src/app/admin/home/_components/AdminHome.tsx
  - 生成相关 API Service、Hook、类型定义

完成！所有文件已根据规范生成。
```

### 示例 2：规范文件已存在

**用户**：创建文件上传组件

**AI**：
```
检测到开发需求。检查规范文件...
[检查中...] spec-kit/domains/{domain}/ 目录下规范文件已存在

直接根据规范生成代码：
  - 读取 spec-kit/domains/{domain}/component-rules.yml
  - 读取 spec-kit/domains/{domain}/api-contracts.yml
  - 生成 src/domains/{domain}/components/{ComponentName}.tsx
  - 生成相关文件...

完成！
```

