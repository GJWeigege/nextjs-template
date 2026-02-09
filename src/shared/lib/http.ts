/**
 * 统一的 HTTP 客户端
 * 
 * 用于所有后端 API 请求的统一入口
 * 提供自动 token 管理、错误处理、loading 状态等功能
 */

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type ResponseType = 'json' | 'blob' | 'text' | 'arrayBuffer' | 'formData';

interface HttpOptions {
  /**
   * 是否显示全局 loading
   * @default true
   */
  loading?: boolean;
  /**
   * URL 查询参数
   * @default {}
   */
  params?: Record<string, unknown>;
  /**
   * 请求体数据
   * @default {}
   */
  data?: Record<string, unknown> | FormData;
  /**
   * 自定义请求头
   * @default {}
   */
  headers?: HeadersInit;
  /**
   * 响应类型
   * @default 'json'
   */
  responseType?: ResponseType;
  /**
   * 请求信号（用于取消请求）
   */
  signal?: AbortSignal;
}

/**
 * 获取用户信息（从 localStorage 或 cookies）
 * 根据实际项目需求修改此函数
 */
function getUserInfo() {
  if (typeof window === 'undefined') {
    return {
      token: '',
      companyId: '',
      companyObjectId: '',
    };
  }

  try {
    // 从 localStorage 获取用户信息
    const userStr = localStorage.getItem('user') || '{}';
    const user = JSON.parse(userStr);
    
    // 从 localStorage 或 cookies 获取 token
    const token = localStorage.getItem('token') || 
                  (typeof document !== 'undefined' && getCookie('token')) || 
                  '';

    return {
      token: token || user.token || '',
      companyId: user.companyId || '',
      companyObjectId: user.companyObjectId || '',
    };
  } catch (error) {
    console.error('获取用户信息失败:', error);
    return {
      token: '',
      companyId: '',
      companyObjectId: '',
    };
  }
}

/**
 * 获取 Cookie 值
 */
function getCookie(name: string): string {
  if (typeof document === 'undefined') return '';
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift() || '';
  return '';
}

/**
 * 构建查询字符串
 */
function buildQueryString(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      searchParams.append(key, String(value));
    }
  });
  return searchParams.toString();
}

/**
 * 构建完整 URL（包含查询参数）
 */
function buildUrl(url: string, params?: Record<string, unknown>): string {
  if (!params || Object.keys(params).length === 0) {
    return url;
  }

  const queryString = buildQueryString(params);
  if (!queryString) {
    return url;
  }

  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}${queryString}`;
}

/**
 * 处理响应数据
 */
async function handleResponse<T>(
  response: Response,
  responseType: ResponseType = 'json'
): Promise<T> {
  // 检查是否为空响应
  const contentLength = response.headers.get('content-length');
  const isEmptyBody = 
    !response.body || 
    response.bodyUsed ||
    (contentLength && Number(contentLength) === 0);

  if (isEmptyBody) {
    // 根据响应类型返回默认值
    switch (responseType) {
      case 'json':
        return {} as T;
      case 'text':
        return '' as T;
      case 'blob':
        return new Blob() as T;
      case 'arrayBuffer':
        return new ArrayBuffer(0) as T;
      case 'formData':
        return new FormData() as T;
      default:
        return undefined as T;
    }
  }

  // 根据响应类型解析数据
  switch (responseType) {
    case 'json':
      return response.json() as Promise<T>;
    case 'text':
      return response.text() as Promise<T>;
    case 'blob':
      return response.blob() as Promise<T>;
    case 'arrayBuffer':
      return response.arrayBuffer() as Promise<T>;
    case 'formData':
      return response.formData() as Promise<T>;
    default:
      return response.json() as Promise<T>;
  }
}

/**
 * 处理错误响应
 */
async function handleError(error: Response): Promise<never> {
  // 401 未授权，跳转到登录页
  if (error.status === 401) {
    if (typeof window !== 'undefined') {
      const currentUrl = window.location.href;
      const loginUrl = `${window.location.origin}/login?redirect_url=${encodeURIComponent(currentUrl)}`;
      // 可以在这里添加错误提示
      // message.error('登录已过期，请重新登录');
      setTimeout(() => {
        window.location.href = loginUrl;
      }, 500);
    }
    return Promise.reject(error);
  }

  // 其他错误，尝试解析错误信息
  try {
    const errorData = await error.json().catch(() => ({}));
    const errorMessage = errorData.message || errorData.error || '请求失败';
    // 可以在这里添加错误提示
    // message.error(errorMessage);
    console.error('API 错误:', errorMessage);
    return Promise.reject(new Error(errorMessage));
  } catch {
    return Promise.reject(error);
  }
}

/**
 * 统一的 HTTP 请求方法
 * 
 * @param url - 请求 URL
 * @param method - HTTP 方法
 * @param options - 请求选项
 * @returns Promise<T>
 * 
 * @example
 * ```typescript
 * // GET 请求
 * const data = await http<ResponseType>('/api/users', 'GET', {
 *   params: { page: 1, size: 10 }
 * });
 * 
 * // POST 请求
 * const result = await http<ResponseType>('/api/users', 'POST', {
 *   data: { name: 'John', email: 'john@example.com' }
 * });
 * ```
 */
export async function http<T>(
  url: string,
  method: HttpMethod,
  options: HttpOptions = {}
): Promise<T> {
  const {
    // loading 参数保留用于未来扩展（如全局 loading 状态管理）
    // loading = true,
    params = {},
    data = {},
    headers = {},
    responseType = 'json',
    signal,
  } = options;

  // 获取用户信息
  const { token, companyId, companyObjectId } = getUserInfo();

  // 构建完整 URL
  const fullUrl = buildUrl(url, params);

  // 构建请求配置
  const requestInit: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'x-token': token,
      'x-company-id': companyId || '',
      'x-company': companyId || '',
      'x-company-object-id': companyObjectId || '',
      ...(typeof window !== 'undefined' && {
        'x-language': getCookie('i18next') || navigator.language || 'zh-CN',
        'x-page-url': window.location.href,
      }),
      ...headers,
    },
    signal,
  };

  // 处理请求体
  const methodsWithBody: HttpMethod[] = ['POST', 'PUT', 'PATCH', 'DELETE'];
  if (methodsWithBody.includes(method)) {
    if (data instanceof FormData) {
      // FormData 请求，不设置 Content-Type（让浏览器自动设置）
      requestInit.body = data;
      // 移除 Content-Type，让浏览器自动设置（包含 boundary）
      const headersObj = new Headers(requestInit.headers);
      headersObj.delete('Content-Type');
      requestInit.headers = headersObj;
    } else if (typeof data === 'object' && Object.keys(data).length > 0) {
      requestInit.body = JSON.stringify(data);
    }
  }

  try {
    const response = await fetch(fullUrl, requestInit);

    if (!response.ok) {
      return handleError(response);
    }

    return handleResponse<T>(response, responseType);
  } catch (error) {
    // 请求被取消
    if (error instanceof Error && error.name === 'AbortError') {
      return Promise.reject(error);
    }

    // 网络错误或其他错误
    console.error('网络请求失败:', error);
    // 可以在这里添加错误提示
    // message.error('网络请求失败，请检查网络连接');
    return Promise.reject(error);
  }
}

/**
 * HTTP 请求方法的便捷封装
 */
export const httpClient = {
  get: <T>(url: string, options?: Omit<HttpOptions, 'data'>) =>
    http<T>(url, 'GET', options),

  post: <T>(url: string, options?: HttpOptions) =>
    http<T>(url, 'POST', options),

  put: <T>(url: string, options?: HttpOptions) =>
    http<T>(url, 'PUT', options),

  patch: <T>(url: string, options?: HttpOptions) =>
    http<T>(url, 'PATCH', options),

  delete: <T>(url: string, options?: HttpOptions) =>
    http<T>(url, 'DELETE', options),
};

export default httpClient;
