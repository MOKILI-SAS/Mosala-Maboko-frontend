import { SITE_CONFIG } from './config'

export type ActorRole = 'user' | 'artisan' | 'admin'

export interface ApiBaseResponse {
  status?: 'success' | 'error' | string
  message?: string
  [key: string]: unknown
}

export class ApiError extends Error {
  statusCode: number
  payload?: unknown

  constructor(message: string, statusCode = 500, payload?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.statusCode = statusCode
    this.payload = payload
  }
}

const TOKEN_STORAGE_KEYS: Record<ActorRole, string> = {
  user: 'mosala_token_user',
  artisan: 'mosala_token_artisan',
  admin: 'mosala_token_admin',
}

const PROFILE_STORAGE_KEYS: Record<ActorRole, string> = {
  user: 'mosala_profile_user',
  artisan: 'mosala_profile_artisan',
  admin: 'mosala_profile_admin',
}

export function getAuthToken(role: ActorRole): string | null {
  if (typeof window === 'undefined') return null
  return window.localStorage.getItem(TOKEN_STORAGE_KEYS[role])
}

export function setAuthSession<TProfile>(
  role: ActorRole,
  token: string,
  profile: TProfile
): void {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(TOKEN_STORAGE_KEYS[role], token)
  window.localStorage.setItem(PROFILE_STORAGE_KEYS[role], JSON.stringify(profile))
}

export function getStoredProfile<TProfile>(role: ActorRole): TProfile | null {
  if (typeof window === 'undefined') return null
  const raw = window.localStorage.getItem(PROFILE_STORAGE_KEYS[role])
  if (!raw) return null
  try {
    return JSON.parse(raw) as TProfile
  } catch {
    return null
  }
}

export function clearAuthSession(role: ActorRole): void {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(TOKEN_STORAGE_KEYS[role])
  window.localStorage.removeItem(PROFILE_STORAGE_KEYS[role])
}

export function extractIndexedItems<T>(payload: Record<string, unknown>): T[] {
  return Object.entries(payload)
    .filter(([key]) => /^\d+$/.test(key))
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([, value]) => value as T)
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: unknown
  role?: ActorRole
  query?: Record<string, string | number | boolean | undefined>
}

export async function apiRequest<T = ApiBaseResponse>(
  path: string,
  options: RequestOptions = {}
): Promise<T & ApiBaseResponse> {
  const { method = 'GET', body, role, query } = options
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const url = new URL(`${SITE_CONFIG.apiUrl}${normalizedPath}`)

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        url.searchParams.set(key, String(value))
      }
    })
  }

  const headers: Record<string, string> = {
    Accept: 'application/json',
  }

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  if (role) {
    const token = getAuthToken(role)
    if (token) {
      headers.Authorization = `Bearer ${token}`
    }
  }

  let response: Response
  try {
    response = await fetch(url.toString(), {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      cache: 'no-store',
    })
  } catch {
    throw new ApiError(
      'Serveur API indisponible pour le moment. Verifiez votre connexion ou reessayez plus tard.',
      0
    )
  }

  let data: T & ApiBaseResponse
  try {
    data = (await response.json()) as T & ApiBaseResponse
  } catch {
    throw new ApiError(
      'Reponse invalide du serveur API.',
      response.status || 500
    )
  }

  const meta = data as unknown as ApiBaseResponse
  if (!response.ok || meta.status === 'error') {
    if (response.status === 401 && role) {
      clearAuthSession(role)
    }
    throw new ApiError(
      typeof meta.message === 'string' && meta.message
        ? meta.message
        : `Erreur serveur (${response.status})`,
      response.status,
      data
    )
  }

  return data
}

export interface SubCategoryDto {
  id: number
  category_id: number
  name: string
  slug?: string
  description?: string
  is_active?: number | boolean
}

export interface CategoryDto {
  id: number
  name: string
  slug: string
  description?: string
  image?: string
  is_active?: number | boolean
  sort_order?: number
  sub_categories?: SubCategoryDto[]
}

export interface ReferenceItemDto {
  id: number
  name?: string
  label?: string
  code?: string
  level_name?: string
  range_label?: string
  value?: string
  [key: string]: unknown
}

export type ReferenceType =
  | 'surface_states'
  | 'occupation_types'
  | 'desired_delays'
  | 'emergency_types'
  | 'contact_reasons'
  | 'experience_ranges'
  | 'technology_levels'
  | 'languages'
  | 'communes'

export interface UserProfileDto {
  id: number
  nom: string
  prenom: string
  telephone: string
  email?: string | null
  is_active?: number
}

export interface ArtisanProfileDto {
  id: number
  nom: string
  prenom: string
  telephone: string
  email?: string | null
  commune?: string
  quartier?: string
  is_available?: number | boolean
  points?: number
  account_status?: string
  categories?: Array<{ id: number; name: string }>
}

export interface AdminProfileDto {
  id: number
  nom: string
  prenom: string
  email: string
}

export async function fetchCategories(simple = false): Promise<CategoryDto[]> {
  const res = await apiRequest<ApiBaseResponse>('/api/v1/categories', {
    query: simple ? { simple: 'true' } : undefined,
  })
  return extractIndexedItems<CategoryDto>(res)
}

export async function fetchReferenceList(type: ReferenceType): Promise<ReferenceItemDto[]> {
  const res = await apiRequest<ApiBaseResponse>('/api/v1/references', {
    query: { type },
  })
  return extractIndexedItems<ReferenceItemDto>(res)
}

export async function submitContactMessage(payload: {
  type: 'particulier' | 'entreprise'
  nom?: string
  entreprise_nom?: string
  telephone: string
  email?: string
  motif_id: number
  message: string
}) {
  return apiRequest<ApiBaseResponse & { id?: number }>('/api/v1/contact', {
    method: 'POST',
    body: payload,
  })
}

export async function submitArtisanApplication(payload: {
  nom: string
  prenom: string
  telephone: string
  email?: string
  sexe?: string
  date_naissance?: string
  years_of_experience_id: number
  technology_level_id: number
  experience_description?: string
  province?: string
  commune: string
  quartier: string
  avenue?: string
  numero?: string
  category_ids: number[]
  language_ids?: number[]
}) {
  return apiRequest<ApiBaseResponse & { id?: number }>('/api/v1/artisan-apply', {
    method: 'POST',
    body: payload,
  })
}

export async function registerUser(payload: {
  nom: string
  prenom: string
  telephone: string
  password: string
  email?: string
}) {
  return apiRequest<ApiBaseResponse>('/api/v2/register', {
    method: 'POST',
    body: payload,
  })
}

export async function loginActor(
  role: ActorRole,
  credentials: { login?: string; email?: string; password: string }
) {
  if (role === 'user') {
    const res = await apiRequest<
      ApiBaseResponse & { token: string; user: UserProfileDto }
    >('/api/v2/login', {
      method: 'POST',
      body: { login: credentials.login, password: credentials.password },
    })
    setAuthSession('user', res.token, res.user)
    return res
  }

  if (role === 'artisan') {
    const res = await apiRequest<
      ApiBaseResponse & { token: string; artisan: ArtisanProfileDto }
    >('/api/v3/login', {
      method: 'POST',
      body: { login: credentials.login, password: credentials.password },
    })
    setAuthSession('artisan', res.token, res.artisan)
    return res
  }

  const res = await apiRequest<
    ApiBaseResponse & { token: string; admin: AdminProfileDto }
  >('/api/v16/login', {
    method: 'POST',
    body: { email: credentials.email || credentials.login, password: credentials.password },
  })
  setAuthSession('admin', res.token, res.admin)
  return res
}

export async function createServiceRequest(payload: {
  sub_service_ids: number[]
  surface_state_id: number
  occupation_id: number
  desired_delay_id: number
  preferred_date: string
  location_commune: string
  location_quartier: string
  location_avenue?: string
  location_numero?: string
  latitude?: number
  longitude?: number
  location_accuracy_m?: number
  location_source?: 'manual' | 'gps_pin'
  preferred_time?: string
  alternative_contact_name?: string
  alternative_contact_phone?: string
  main_contact_name?: string
  main_contact_phone?: string
  main_contact_email?: string
  artisan_id?: number
  description?: string
  additional_info?: string
}) {
  return apiRequest<
    ApiBaseResponse & {
      id: number
      unique_code: string
      status: string
      created_at: string
      latitude?: number | null
      longitude?: number | null
      email_confirmation_sent?: boolean
    }
  >('/api/v2/service-request', {
    method: 'POST',
    role: 'user',
    body: payload,
  })
}

export async function trackGuestRequest(code: string, phone: string) {
  return apiRequest<
    ApiBaseResponse & {
      request: {
        id: number
        unique_code: string
        status: string
        location_commune: string
        location_quartier: string
        latitude?: number | null
        longitude?: number | null
        preferred_date?: string
        category_name: string
        sub_services: string[]
        artisan_name: string
      }
    }
  >('/api/v1/requests', {
    query: { code: code.trim().toUpperCase(), phone: phone.trim() },
  })
}

export async function createEmergencyRequest(payload: {
  emergency_type_id: number
  commune: string
  nom?: string
  telephone?: string
}) {
  return apiRequest<ApiBaseResponse & { id?: number; unique_code?: string }>(
    '/api/v2/emergency-request',
    {
      method: 'POST',
      role: 'user',
      body: payload,
    }
  )
}

export interface UploadedMediaDto {
  id: number
  purpose: string
  public_url: string
  full_url: string
  mime_type: string
  size_bytes: number
  media_type: 'image' | 'video' | 'document'
}

export interface BoutiqueAdDto {
  id: number
  title: string
  slogan?: string | null
  banner_label?: string | null
  description?: string | null
  commune: string
  repere?: string | null
  telephone?: string | null
  whatsapp?: string | null
  category_ids: number[]
  media_type: 'image' | 'video' | 'none'
  media_url?: string | null
  target_url?: string | null
  priority: number
  is_active: boolean
}

export interface PaymentTransactionDto {
  id: number
  reference: string
  freshpay_transaction_id?: string | null
  financial_institution_id?: string | null
  actor_type: string
  actor_id?: number | null
  purpose: string
  purpose_ref_id?: number | null
  amount_usd: number | string
  exchange_rate: number | string
  currency: 'USD' | 'CDF'
  amount_charged: number | string
  method: 'airtel' | 'mpesa' | 'orange' | 'afrimoney'
  customer_number: string
  firstname?: string | null
  lastname?: string | null
  status: 'initiated' | 'submitted' | 'pending' | 'successful' | 'failed'
  status_description?: string | null
  provider_mode: string
  created_at: string
  verified_at?: string | null
}

export interface ChatConversationDto {
  service_request_id: number
  request_code: string
  status: string
  commune: string
  category_name: string
  user_name: string
  artisan_name: string
  last_message?: string | null
  last_message_at?: string | null
  unread_count: number
}

export interface ChatMessageDto {
  id: number
  sender_role: 'user' | 'artisan' | 'admin'
  sender_id: number
  message: string
  attachment_url?: string | null
  attachment_mime?: string | null
  is_read: boolean
  created_at: string
}

export async function uploadMediaFile(
  file: File,
  role: ActorRole,
  purpose = 'general'
): Promise<UploadedMediaDto> {
  const token = getAuthToken(role)
  const form = new FormData()
  form.append('file', file)
  form.append('purpose', purpose)

  const res = await fetch(`${SITE_CONFIG.apiUrl}/api/v1/upload`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    body: form,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new ApiError(data.message || 'Échec du téléversement.', res.status, data)
  }
  return data as UploadedMediaDto
}

export async function fetchPublicAds() {
  return apiRequest<ApiBaseResponse & { ads: BoutiqueAdDto[]; total: number }>('/api/v1/ads')
}

export async function fetchAdminAds() {
  return apiRequest<ApiBaseResponse & { ads: BoutiqueAdDto[]; total: number }>('/api/v16/ads', {
    role: 'admin',
  })
}

export async function createAdminAd(payload: Partial<BoutiqueAdDto> & { title: string }) {
  return apiRequest<ApiBaseResponse & BoutiqueAdDto>('/api/v16/ads', {
    method: 'POST',
    role: 'admin',
    body: payload,
  })
}

export async function updateAdminAd(payload: Partial<BoutiqueAdDto> & { id: number }) {
  return apiRequest<ApiBaseResponse & BoutiqueAdDto>('/api/v16/ads', {
    method: 'PUT',
    role: 'admin',
    body: payload,
  })
}

export async function deleteAdminAd(id: number) {
  return apiRequest<ApiBaseResponse>('/api/v16/ads', {
    method: 'DELETE',
    role: 'admin',
    body: { id },
  })
}

export async function fetchPaymentQuote(amountUsd?: number) {
  return apiRequest<
    ApiBaseResponse & {
      amount_usd: number
      usd_to_cdf_rate: number
      amount_cdf: number
      currencies: Array<'USD' | 'CDF'>
      methods: Array<{ id: 'mpesa' | 'airtel' | 'orange' | 'afrimoney'; label: string }>
    }
  >('/api/v1/payments/quote', {
    query: amountUsd ? { amount_usd: amountUsd } : undefined,
  })
}

export async function initiateFreshPay(
  role: 'user' | 'artisan',
  payload: {
    amount_usd: number
    currency: 'USD' | 'CDF'
    method: 'mpesa' | 'airtel' | 'orange' | 'afrimoney'
    customer_number: string
    purpose?: 'service_payment' | 'artisan_badge' | 'other'
    purpose_ref_id?: number
  }
) {
  return apiRequest<ApiBaseResponse & { transaction: PaymentTransactionDto; usd_to_cdf_rate: number }>(
    '/api/v2/payments/initiate',
    {
      method: 'POST',
      role,
      body: payload,
    }
  )
}

export async function fetchMyPayments(role: 'user' | 'artisan') {
  return apiRequest<ApiBaseResponse & { transactions: PaymentTransactionDto[]; usd_to_cdf_rate: number }>(
    '/api/v2/payments',
    { role }
  )
}

export async function fetchAdminPayments(status?: string) {
  return apiRequest<
    ApiBaseResponse & {
      summary: {
        total_count: number
        successful_count: number
        pending_count: number
        failed_count: number
        total_usd_successful: number
        artisan_share_percent?: number
        platform_commission_percent?: number
        total_artisan_payout_usd?: number
        total_platform_commission_usd?: number
        usd_to_cdf_rate: number
      }
      transactions: PaymentTransactionDto[]
    }
  >('/api/v16/payments', {
    role: 'admin',
    query: status ? { status } : undefined,
  })
}

export async function fetchAdminSettings() {
  return apiRequest<
    ApiBaseResponse & {
      settings: Record<string, { value: string; description?: string }>
      usd_to_cdf_rate: number
      categories: Array<{ id: number; name: string; slug: string; base_price_usd?: number | null; price_note?: string | null }>
    }
  >('/api/v16/settings', { role: 'admin' })
}

export async function updateAdminSettings(payload: {
  usd_to_cdf_rate?: number
  freshpay_mode?: 'sandbox' | 'live'
  artisan_badge_fee_usd?: number
  default_service_deposit_usd?: number
  artisan_share_percent?: number
  platform_commission_percent?: number
  official_tariffs_version?: string
  category_tariffs?: Array<{ id: number; base_price_usd?: number | null; price_note?: string | null }>
}) {
  return apiRequest<ApiBaseResponse & { usd_to_cdf_rate: number }>('/api/v16/settings', {
    method: 'PUT',
    role: 'admin',
    body: payload,
  })
}

export async function fetchChatConversations(role: 'user' | 'artisan') {
  const path = role === 'artisan' ? '/api/v3/chat' : '/api/v2/chat'
  return apiRequest<ApiBaseResponse & { conversations: ChatConversationDto[] }>(path, { role })
}

export async function fetchChatMessages(role: 'user' | 'artisan', requestId: number) {
  const path = role === 'artisan' ? '/api/v3/chat' : '/api/v2/chat'
  return apiRequest<
    ApiBaseResponse & {
      conversation: {
        service_request_id: number
        request_code: string
        status: string
        commune: string
        category_name: string
        user_name: string
        artisan_name: string
      }
      messages: ChatMessageDto[]
    }
  >(path, { role, query: { request_id: requestId } })
}

export async function sendChatMessage(
  role: 'user' | 'artisan',
  payload: {
    service_request_id: number
    message: string
    attachment_url?: string
    attachment_mime?: string
  }
) {
  const path = role === 'artisan' ? '/api/v3/chat' : '/api/v2/chat'
  return apiRequest<ApiBaseResponse & ChatMessageDto>(path, {
    method: 'POST',
    role,
    body: payload,
  })
}
