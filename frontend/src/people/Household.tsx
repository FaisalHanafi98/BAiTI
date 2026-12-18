import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { useTranslation } from 'react-i18next'
import type { components } from '../api/types.gen'
import { describeError } from '../api/errors'
import { browserSession } from '../auth/browser'
import { Callout, EmptyState, PageHeader, Skeleton, SurfaceCard } from '../components/ui'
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
    <SurfaceCard>
      <PageHeader title={t('people.household')} />
      {residency.isPending && <Skeleton lines={3} />}
      {residency.isError && notFound && <EmptyState title={t('people.noActiveResidency')} />}
      {residency.isError && !notFound && (
        <Callout tone="danger" role="alert">
          <div className="row">
            <span>{t(describeError(residency.error, 'people').key)}</span>
            <button type="button" className="secondary" onClick={() => void residency.refetch()}>
              {t('retry')}
            </button>
          </div>
        </Callout>
      )}
      {residency.data && (
        <>
          <Callout tone="notice">
            <strong>{residency.data.blockName}</strong> — {residency.data.unitNo} (
            {t(residency.data.residentType === 'OWNER' ? 'people.owner' : 'people.tenant')})
          </Callout>
          {residency.data.id && (
            <FamilySection
              residentId={residency.data.id}
              mutable={residency.data.status === 'ACTIVE'}
            />
          )}
        </>
      )}
    </SurfaceCard>
  )
}
