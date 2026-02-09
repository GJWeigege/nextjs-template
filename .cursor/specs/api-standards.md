# API 设计标准

## 后端接口规范

> 注意：本项目不开发 API 路由，只通过 HTTP 请求调用后端接口。

## RESTful 规范

### 资源命名
- 使用名词复数形式：`/api/v1/files`, `/api/v1/roles`
- 层级关系使用路径：`/api/v1/folders/{id}/files`
- 操作使用 HTTP 方法：GET（查询）、POST（创建）、PUT（更新）、DELETE（删除）

### 请求格式

#### 查询参数
```typescript
GET /api/v1/files?page=1&size=20&folderId=123&keyword=test
```

#### 请求体
```typescript
POST /api/v1/files
Content-Type: application/json

{
  "name": "example.jpg",
  "folderId": 123,
  "visibility": "private"
}
```

### 响应格式

#### 成功响应
```typescript
{
  "code": 0,
  "message": "success",
  "data": {
    // 响应数据
  }
}
```

#### 分页响应
```typescript
{
  "code": 0,
  "message": "success",
  "data": {
    "items": [],
    "total": 100,
    "page": 1,
    "page_size": 20,
    "total_pages": 5
  }
}
```

#### 错误响应
```typescript
{
  "code": 400,
  "message": "Invalid parameter",
  "error": {
    "field": "name",
    "reason": "Name is required"
  }
}
```

## HTTP 客户端使用

### 基础用法
```typescript
import { http } from '@/shared/lib/http';

// GET 请求
const response = await http.get('/api/v1/files', {
  params: { page: 1, size: 20 }
});

// POST 请求
const response = await http.post('/api/v1/files', {
  name: 'example.jpg',
  folderId: 123
});
```

### 请求头
HTTP 客户端会自动添加以下请求头：
- `Authorization: Bearer {token}` - 从 localStorage 获取
- `x-company-id: {companyId}` - 从 localStorage 获取
- `x-company: {companyId}` - 从 localStorage 获取
- `x-company-object-id: {companyObjectId}` - 从 localStorage 获取
- `x-page-url: {currentUrl}` - 当前页面 URL（用于埋点）

### 权限码格式
```
{domain}:{resource}:{action}

示例：
- content:file:upload
- content:file:delete
- user:profile:update
- rbac:role:update（如需要）
```

## 错误码规范

| 错误码 | HTTP 状态码 | 说明 |
|--------|------------|------|
| 0 | 200 | 成功 |
| 400 | 400 | 请求参数错误 |
| 401 | 401 | 未授权 |
| 403 | 403 | 权限不足 |
| 404 | 404 | 资源不存在 |
| 500 | 500 | 服务器错误 |

## API Service 实现

### 文件位置
API Service 文件应放在 `src/domains/{domain}/api/` 目录下。

### 示例
```typescript
// src/domains/content/api/files.ts
import { http } from '@/shared/lib/http';
import type { ApiResponse } from '@/shared/lib/http';

export interface FileListParams {
  folderId?: string;
  page?: number;
  size?: number;
  keyword?: string;
}

export interface FileListResponse {
  items: File[];
  total: number;
  page: number;
  page_size: number;
}

export function getFiles(params: FileListParams) {
  return http.get<FileListResponse>('/api/v1/content/files', {
    params
  });
}
```

## 数据验证

### 请求验证
- 使用 Zod 进行参数验证（在调用 API Service 前）
- 验证失败应在前端显示错误信息

### 响应验证
- 使用 TypeScript 类型确保响应格式正确
- 运行时验证关键字段（可选）

