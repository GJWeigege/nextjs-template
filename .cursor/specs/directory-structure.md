# 目录结构映射表

## 业务域映射

> **模板说明**：以下为示例业务域结构，请根据实际项目需求进行修改。

### 业务域通用结构

每个业务域（domain）应遵循以下目录结构：

```
src/domains/{domain-name}/
├── components/              # 业务组件
│   ├── {ComponentName}.tsx
│   └── ...
├── hooks/                   # 自定义 Hooks
│   ├── use{Resource}.ts
│   └── ...
├── types/                   # TypeScript 类型定义
│   ├── {resource}.ts
│   └── ...
└── api/                     # API Service
    ├── {resource}.ts
    └── ...
```

### 示例：内容管理域

```
src/domains/content/
├── components/
│   ├── FileUploader.tsx      # 文件上传组件
│   ├── FileList.tsx          # 文件列表
│   └── FilePreview.tsx       # 文件预览
├── hooks/
│   ├── useFiles.ts           # 文件列表 Hook
│   └── useFileUpload.ts     # 文件上传 Hook
├── types/
│   └── file.ts              # 文件类型定义
└── api/
    └── files.ts             # 文件 API Service
```

### 示例：用户管理域

```
src/domains/user/
├── components/
│   ├── UserList.tsx          # 用户列表
│   └── UserForm.tsx          # 用户表单
├── hooks/
│   └── useUsers.ts          # 用户 Hook
├── types/
│   └── user.ts             # 用户类型定义
└── api/
    └── users.ts            # 用户 API Service
```

## 共享资源映射

### UI 组件

```
src/shared/ui/
├── Button.tsx               # 基础按钮
├── Input.tsx                # 基础输入框
├── Modal.tsx                # 模态框
├── ConfirmDialog.tsx        # 确认对话框
├── Table.tsx                # 表格
└── Form.tsx                 # 表单
```

### 工具函数

```
src/shared/lib/
├── http.ts                  # HTTP 客户端（Axios 封装）
├── format.ts                # 格式化函数
├── validation.ts            # 验证函数
└── date.ts                  # 日期处理
```

### 通用逻辑

```
src/shared/utils/
├── permission.ts            # 权限检查工具（如需要）
└── error-handler.ts        # 错误处理
```

## 路由映射

### 路由结构（Next.js App Router）

> **模板说明**：根据项目需求，可以有不同的路由组织方式。

#### 示例：管理端和客户端分离

```
app/
├── admin/                   # 管理端路由
│   ├── layout.tsx          # 管理端布局
│   ├── page.tsx            # 管理端首页
│   └── {domain}/           # 业务域路由
│       ├── page.tsx        # 列表页
│       └── [id]/
│           └── page.tsx    # 详情页
└── client/                  # 客户端路由
    ├── layout.tsx          # 客户端布局
    ├── page.tsx            # 客户端首页
    └── dashboard/
        └── page.tsx        # 仪表盘
```

#### 示例：单一应用结构

```
app/
├── layout.tsx              # 根布局
├── page.tsx                # 首页
└── {domain}/               # 业务域路由
    ├── page.tsx            # 列表页
    └── [id]/
        └── page.tsx        # 详情页
```

### API Service（HTTP 请求封装）

> **注意**：本项目不开发 Next.js API 路由，只通过 HTTP 请求调用后端接口。

```
src/domains/{domain}/api/
├── {resource}.ts          # 资源相关 API
└── ...
```

## 命名规范

### 文件命名
- 组件文件：PascalCase（如 `FileUploader.tsx`）
- Hook 文件：camelCase，以 `use` 开头（如 `useFiles.ts`）
- 类型文件：camelCase（如 `file.ts`）
- API Service 文件：camelCase，复数形式（如 `files.ts`）

### 目录命名
- 业务域目录：kebab-case（如 `content`、`user`）
- 共享目录：kebab-case（如 `shared`）

## 扩展说明

1. **业务域扩展**：根据项目需求添加新的业务域目录
2. **共享资源扩展**：将可复用的组件和工具放在 `src/shared/` 目录
3. **路由扩展**：根据业务需求组织路由结构
