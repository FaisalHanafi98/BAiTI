import { browserSession } from '../auth/browser'

export const DECIMAL_AMOUNT_PATTERN = /^\d{1,10}(\.\d{1,2})?$/

/**
 * Formats a decimal amount string (or OpenAPI numeric value) into a grouped
 * currency string using BigInt whole-number grouping with zero float rounding.
 */
export function formatMoney(value?: string | number | null, currencyLabel = 'RM'): string {
  if (value === null || value === undefined) return `${currencyLabel} 0.00`
  if (typeof value === 'number' && !Number.isFinite(value)) return `${currencyLabel} 0.00`
  const clean = String(value).trim()
  if (!clean) return `${currencyLabel} 0.00`
  const negative = clean.startsWith('-')
  const unsigned = negative ? clean.slice(1) : clean
  const [rawWhole = '0', rawFrac = ''] = unsigned.split('.')
  const wholeDigits = rawWhole.replace(/\D/g, '') || '0'
  const whole = BigInt(wholeDigits).toLocaleString('en-MY')
  const frac = rawFrac.replace(/\D/g, '').padEnd(2, '0').slice(0, 2)
  return `${negative ? '-' : ''}${currencyLabel} ${whole}.${frac}`
}

export async function downloadPaymentProof(paymentId: string) {
  const response = await browserSession.api.get<Blob>(`/api/payments/${paymentId}/proof`, {
    responseType: 'blob',
  })
  const disposition = String(response.headers['content-disposition'] ?? '')
  const match = /filename="?([^";]+)"?/i.exec(disposition)
  const filename = match?.[1] || `payment-proof-${paymentId}`
  const href = URL.createObjectURL(response.data)
  try {
    const link = document.createElement('a')
    link.href = href
    link.download = filename
    document.body.appendChild(link)
    link.click()
    link.remove()
  } finally {
    URL.revokeObjectURL(href)
  }
}
