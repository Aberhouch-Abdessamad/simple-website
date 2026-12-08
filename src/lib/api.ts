import { env } from '../config/env'

/**
 * Thin REST client for the Laravel backend.
 * All endpoints are relative to VITE_API_BASE_URL — never hardcode URLs elsewhere.
 * No mock or simulated responses: if the API is not configured, calls fail explicitly.
 */

export class ApiNotConfiguredError extends Error {
  constructor() {
    super('API base URL is not configured (VITE_API_BASE_URL).')
    this.name = 'ApiNotConfiguredError'
  }
}

export class ApiValidationError extends Error {
  readonly fields: Record<string, string[]>
  constructor(message: string, fields: Record<string, string[]>) {
    super(message)
    this.name = 'ApiValidationError'
    this.fields = fields
  }
}

export class ApiNetworkError extends Error {
  constructor() {
    super('Network error')
    this.name = 'ApiNetworkError'
  }
}

export class ApiResponseError extends Error {
  readonly status: number
  constructor(status: number) {
    super(`Unexpected API response (${status})`)
    this.name = 'ApiResponseError'
    this.status = status
  }
}

export const endpoints = {
  inquiries: '/inquiries',
  products: '/products',
  industries: '/industries',
  faqs: '/faqs',
  documents: '/documents',
} as const

async function request<T>(path: string, init: RequestInit & { lang?: string } = {}): Promise<T> {
  if (!env.apiBaseUrl) throw new ApiNotConfiguredError()
  const { lang, headers, ...rest } = init
  let response: Response
  try {
    response = await fetch(`${env.apiBaseUrl}${path}`, {
      ...rest,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...(lang ? { 'Accept-Language': lang } : {}),
        ...headers,
      },
    })
  } catch {
    throw new ApiNetworkError()
  }

  if (response.status === 422) {
    const body = (await response.json().catch(() => ({}))) as { message?: string; errors?: Record<string, string[]> }
    throw new ApiValidationError(body.message ?? 'Validation failed', body.errors ?? {})
  }
  if (!response.ok) throw new ApiResponseError(response.status)
  if (response.status === 204) return undefined as T
  return (await response.json()) as T
}

/* ---------------------------------------------------------------- inquiries */

export type InquirySource = 'contact' | 'fire' | 'microwave' | 'leak'

export interface InquiryPayload {
  full_name: string
  company: string
  email: string
  phone: string | null
  country: string
  solution: 'fire' | 'microwave' | 'leak' | 'other'
  project_type: string | null
  description: string
  consent: boolean
  source: InquirySource
  locale: string
  /** Honeypot — must stay empty. */
  website: string
}

export function submitInquiry(payload: InquiryPayload) {
  return request<{ id?: number | string }>(endpoints.inquiries, {
    method: 'POST',
    body: JSON.stringify(payload),
    lang: payload.locale,
  })
}
