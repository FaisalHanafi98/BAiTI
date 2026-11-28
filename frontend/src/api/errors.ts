import axios from 'axios'

export function isWriteUnconfirmed(error: unknown) {
  return axios.isAxiosError(error) && (!error.response || error.response.status >= 500)
}

export function describeError(
  error: unknown,
  context: 'signIn' | 'password' | 'property' | 'people' | 'roles' | 'finance' | 'complaints' | 'maintenance' | 'facilities' | 'community' | 'visitors' | 'notifications',
) {
  if (!axios.isAxiosError(error)) return { key: 'errors.unavailable' }
  const status = error.response?.status
  if (status === 429) {
    const seconds = Number(error.response?.headers['retry-after'])
    return { key: 'errors.rateLimit', seconds: seconds > 0 ? seconds : 60 }
  }
  if (status === 401) {
    return { key: context === 'signIn' ? 'errors.signIn' : context === 'password' ? 'errors.password' : 'errors.session' }
  }
  if (status === 400) return { key: 'errors.invalid' }
  if (status === 403) return { key: 'errors.denied' }
  if (status === 404) return { key: context === 'visitors' ? 'visitors.invalidCodeOrMissing' : 'errors.missing' }
  if (status === 409) {
    const detail = error.response?.data?.detail
    const fields = error.response?.data?.errors
    if (context === 'facilities' && detail === 'SLOT_TAKEN') return { key: 'facilities.slotTaken' }
    if (context === 'facilities' && Array.isArray(fields) && fields.some((field) => field?.field === 'name')) return { key: 'facilities.duplicateName' }
    if (context === 'facilities' && Array.isArray(fields) && fields.some((field) => field?.field === 'facilityId')) return { key: 'facilities.unavailable' }
    if (context === 'facilities' && Array.isArray(fields) && fields.some((field) => field?.field === 'timeSlot')) return { key: 'facilities.cannotCancelAfterStart' }
    if (context === 'facilities' && Array.isArray(fields) && fields.some((field) => field?.field === 'status')) return { key: 'facilities.invalidTransition' }
    if (context === 'people' && Array.isArray(fields) && fields.some((field) => field?.field === 'email')) return { key: 'people.duplicateEmail' }
    if (context === 'people' && Array.isArray(fields) && fields.some((field) => field?.field === 'userId')) return { key: 'people.duplicatePortalUser' }
    if (context === 'roles' && Array.isArray(fields) && fields.some((field) => field?.field === 'name')) return { key: 'people.duplicateRole' }
    if (context === 'finance' && Array.isArray(fields) && fields.some((field) => field?.field === 'billingMonth')) return { key: 'finance.duplicateBill' }
    if (context === 'finance' && Array.isArray(fields) && fields.some((field) => field?.field === 'amountPaid')) return { key: 'finance.overpay' }
    if (context === 'complaints' && Array.isArray(fields) && fields.some((field) => field?.field === 'name')) return { key: 'complaints.duplicateCategory' }
    if (context === 'complaints' && Array.isArray(fields) && fields.some((field) => field?.field === 'status')) return { key: 'complaints.invalidTransition' }
    if (context === 'maintenance' && Array.isArray(fields) && fields.some((field) => field?.field === 'status')) return { key: 'maintenance.invalidTransition' }
    if (Array.isArray(fields) && fields.some((field) => field?.field === 'name')) return { key: 'errors.duplicateBlock' }
    if (Array.isArray(fields) && fields.some((field) => field?.field === 'unitNo')) return { key: 'errors.duplicateUnit' }
    return { key: 'errors.conflict' }
  }
  return { key: 'errors.unavailable' }
}
