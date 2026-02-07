const API_BASE = import.meta.env.VITE_API_URL ?? '/api'

export interface ApiError {
  message: string
  code?: string
  status?: number
}

async function handleResponse<T>(response: Response): Promise<T> {
  const contentType = response.headers.get('content-type')
  const isJson = contentType?.includes('application/json')

  if (!response.ok) {
    const error: ApiError = {
      message: 'An error occurred',
      status: response.status,
    }
    if (isJson) {
      try {
        const data = await response.json()
        error.message = data.message ?? data.error ?? error.message
        error.code = data.code
      } catch {
        // use default
      }
    } else {
      error.message = await response.text() || error.message
    }
    throw error
  }

  if (response.status === 204) return undefined as T
  if (isJson) return response.json() as Promise<T>
  return response.text() as unknown as T
}

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('access_token')
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }
  if (token) headers['Authorization'] = `Bearer ${token}`
  return headers
}

export async function apiGet<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    method: 'GET',
    headers: { ...getAuthHeaders(), ...options?.headers } as HeadersInit,
  })
  return handleResponse<T>(response)
}

export async function apiPost<T>(path: string, body?: unknown, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    method: 'POST',
    headers: { ...getAuthHeaders(), ...options?.headers } as HeadersInit,
    body: body ? JSON.stringify(body) : undefined,
  })
  return handleResponse<T>(response)
}

export async function apiPut<T>(path: string, body?: unknown, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    method: 'PUT',
    headers: { ...getAuthHeaders(), ...options?.headers } as HeadersInit,
    body: body ? JSON.stringify(body) : undefined,
  })
  return handleResponse<T>(response)
}

export async function apiPatch<T>(path: string, body?: unknown, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    method: 'PATCH',
    headers: { ...getAuthHeaders(), ...options?.headers } as HeadersInit,
    body: body ? JSON.stringify(body) : undefined,
  })
  return handleResponse<T>(response)
}

export async function apiDelete<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    method: 'DELETE',
    headers: { ...getAuthHeaders(), ...options?.headers } as HeadersInit,
  })
  return handleResponse<T>(response)
}

export function setAuthToken(token: string) {
  localStorage.setItem('access_token', token)
}

export function clearAuthToken() {
  localStorage.removeItem('access_token')
}

export function getAuthToken(): string | null {
  return localStorage.getItem('access_token')
}
