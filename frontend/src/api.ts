import axios from 'axios'

export const api = axios.create({
  baseURL: '/api',
  timeout: 15000,
})

export type Record = { [key: string]: any }

/**
 * 提取可展示的错误信息：优先用后端返回的 error 字段。
 */
export function errorMessage(e: unknown, fallback: string): string {
  if (axios.isAxiosError<{ error?: string }>(e)) {
    return e.response?.data?.error || e.message || fallback
  }
  return e instanceof Error && e.message ? e.message : fallback
}
