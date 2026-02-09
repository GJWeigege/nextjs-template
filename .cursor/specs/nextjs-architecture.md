# Next.js 架构规范

## App Router 结构

### 路由组织
- 使用 `admin/` 和 `client/` 目录区分管理端和客户端
- 每个目录有独立的 `layout.tsx` 用于布局
- 本项目不开发 Next.js API 路由，只通过 HTTP 请求调用后端接口

### 布局系统
```typescript
app/
├── layout.tsx              # 根布局（包含 AntdRegistry）
├── admin/
│   ├── layout.tsx         # 管理端布局
│   ├── page.tsx           # 管理端首页
│   └── {domain}/
│       └── page.tsx
└── client/
    ├── layout.tsx         # 客户端布局
    ├── page.tsx           # 客户端首页
    └── dashboard/
        └── page.tsx
```

### 服务端组件优先
- 默认使用 Server Components
- 仅在需要交互时使用 `'use client'`
- 数据获取通常在客户端组件中进行（通过 HTTP 请求）

### API Service 规范
```typescript
// src/domains/{domain}/api/{resource}.ts
import { http } from '@/shared/lib/http';
import type { ApiResponse } from '@/shared/lib/http';

export interface FileUploadRequest {
  file: File;
  folderId?: string;
  visibility?: 'private' | 'department' | 'public';
}

export interface FileUploadResponse {
  fileId: string;
  fileName: string;
  fileUrl: string;
}

export function uploadFile(data: FileUploadRequest) {
  const formData = new FormData();
  formData.append('file', data.file);
  if (data.folderId) formData.append('folderId', data.folderId);
  if (data.visibility) formData.append('visibility', data.visibility);

  return http.post<FileUploadResponse>('/api/v1/content/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
}
```

## 数据获取策略

### Server Components
```typescript
// app/admin/{domain}/page.tsx
export default async function ContentLibraryPage() {
  // 注意：数据获取通常在客户端组件中进行
  // 服务端组件主要用于静态内容渲染
  return <FileList />;
}
```

### Client Components
```typescript
'use client';
import { useEffect, useState } from 'react';
import { useFiles } from '@/domains/{domain}/hooks/useFiles';

export function FileList() {
  const { files, loading } = useFiles();
  // 客户端交互逻辑
}
```

## 中间件

### 路由保护中间件（可选）
```typescript
// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 路由保护逻辑（如需要）
  const token = request.cookies.get('token');
  
  if (!token && request.nextUrl.pathname.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/client/:path*'],
};
```

## 环境变量

- 使用 `NEXT_PUBLIC_` 前缀暴露给客户端
- API 基础 URL: `NEXT_PUBLIC_API_BASE_URL` 或 `NEXT_PUBLIC_BASE_URL`
- 统一在 `.env.local` 中配置
