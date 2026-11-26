import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { useTranslation } from 'react-i18next'
import type { components } from '../api/types.gen'
import { describeError } from '../api/errors'
import { browserSession } from '../auth/browser'
import { FamilySection } from './FamilyMembers'

type Resident = components['schemas']['ResidentResponse']

const api = browserSession.api

export function Household() {
  const { t } = useTranslation()
  const residency = useQuery({
    queryKey: ['people', 'me-residency'],
    queryFn: async ({ signal }) => (await api.get<Resident>('/api/residents/me', { signal })).data,
  })
  const notFound = axios.isAxiosError(residency.error) && residency.error.response?.status === 404
  return (
    <section className="card">
      <h1>{t('people.household')}</h1>
      {residency.isPending && <p role="status">{t('loading')}</p>}
      {residency.isError && notFound && <p>{t('people.noActiveResidency')}</p>}
      {residency.isError && !notFound && (
        <div className="callout" data-tone="danger">
          <p role="alert">{t(describeError(residency.error, 'people').key)}</p>
          <button className="secondary" onClick={() => void residency.refetch()}>
            {t('retry')}
          </button>
        </div>
      )}
      {residency.data && (
        <>
          <div className="callout" data-tone="notice">
            <p>
              <strong>{residency.data.blockName}</strong> — {residency.data.unitNo} (
              {t(residency.data.residentType === 'OWNER' ? 'people.owner' : 'people.tenant')})
            </p>
          </div>
          {residency.data.id && (
            <FamilySection residentId={residency.data.id} mutable={residency.data.status === 'ACTIVE'} />
          )}
        </>
      )}
    </section>
  )
}
