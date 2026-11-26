import http from 'k6/http'
import { check, sleep } from 'k6'

const BASE_URL = __ENV.BAITI_BASE_URL || 'http://127.0.0.1:8080'
const TENANT_SLUG = __ENV.BAITI_TENANT_SLUG || 'baiti-demo'
const EMAIL = __ENV.BAITI_EMAIL || 'manager@example.invalid'
const PASSWORD = __ENV.BAITI_PASSWORD || ''

export function authenticate() {
  const res = http.post(
    `${BASE_URL}/api/auth/login`,
    JSON.stringify({ email: EMAIL, password: PASSWORD }),
    {
      headers: {
        'Content-Type': 'application/json',
        'X-Tenant-Slug': TENANT_SLUG,
      },
    },
  )
  check(res, { 'login succeeded': (r) => r.status === 200 })
  return res.json('accessToken')
}

export function exerciseMixedTraffic(token) {
  const headers = {
    Authorization: `Bearer ${token}`,
    'X-Tenant-Slug': TENANT_SLUG,
  }
  const dashboard = http.get(`${BASE_URL}/api/dashboard`, {
    headers,
    tags: { endpoint: 'dashboard' },
  })
  check(dashboard, {
    'dashboard 200': (r) => r.status === 200,
    'request id echoed': (r) => Boolean(r.headers['X-Request-Id']),
  })

  const bills = http.get(`${BASE_URL}/api/bills?page=0&size=20`, {
    headers,
    tags: { endpoint: 'bills' },
  })
  check(bills, { 'bills 200': (r) => r.status === 200 })

  const complaints = http.get(`${BASE_URL}/api/complaints?page=0&size=20`, {
    headers,
    tags: { endpoint: 'complaints' },
  })
  check(complaints, { 'complaints 200': (r) => r.status === 200 })

  const maintenance = http.get(`${BASE_URL}/api/maintenance-requests?page=0&size=20`, {
    headers,
    tags: { endpoint: 'maintenance' },
  })
  check(maintenance, { 'maintenance 200': (r) => r.status === 200 })

  sleep(0.25)
}
