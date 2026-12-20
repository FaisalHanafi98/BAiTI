import { Suspense, lazy, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Navigate, Route, Routes } from 'react-router-dom'
import { MotionProvider } from './components/motion/MotionProvider'
import { Skeleton, SurfaceCard } from './components/ui'
import { browserSession, useSession } from './auth/browser'
import { Login, Password } from './auth/Forms'
import { Dashboard } from './dashboard/Dashboard'
import { AppShell } from './shell/AppShell'
import { NotFoundPage } from './shell/NotFoundPage'

const ComplaintCategories = lazy(() =>
  import('./complaints/ComplaintCategories').then((m) => ({ default: m.ComplaintCategories })),
)
const ComplaintDetail = lazy(() =>
  import('./complaints/ComplaintDetail').then((m) => ({ default: m.ComplaintDetail })),
)
const ComplaintQueue = lazy(() =>
  import('./complaints/ComplaintQueue').then((m) => ({ default: m.ComplaintQueue })),
)
const MyComplaints = lazy(() =>
  import('./complaints/MyComplaints').then((m) => ({ default: m.MyComplaints })),
)
const SubmitComplaint = lazy(() =>
  import('./complaints/SubmitComplaint').then((m) => ({ default: m.SubmitComplaint })),
)

const MyRequests = lazy(() =>
  import('./maintenance/MyRequests').then((m) => ({ default: m.MyRequests })),
)
const RequestDetail = lazy(() =>
  import('./maintenance/RequestDetail').then((m) => ({ default: m.RequestDetail })),
)
const RequestQueue = lazy(() =>
  import('./maintenance/RequestQueue').then((m) => ({ default: m.RequestQueue })),
)
const SubmitRequest = lazy(() =>
  import('./maintenance/SubmitRequest').then((m) => ({ default: m.SubmitRequest })),
)

const Bills = lazy(() => import('./finance/Bills').then((m) => ({ default: m.Bills })))
const ArrearsPage = lazy(() =>
  import('./finance/ArrearsPage').then((m) => ({ default: m.ArrearsPage })),
)
const MyBills = lazy(() => import('./finance/MyBills').then((m) => ({ default: m.MyBills })))
const PaymentMethods = lazy(() =>
  import('./finance/PaymentMethods').then((m) => ({ default: m.PaymentMethods })),
)

const NotificationsPage = lazy(() =>
  import('./system/NotificationsPage').then((m) => ({ default: m.NotificationsPage })),
)

const BookFacilityPage = lazy(() =>
  import('./facilities/BookFacilityPage').then((m) => ({ default: m.BookFacilityPage })),
)
const BookingApprovalsPage = lazy(() =>
  import('./facilities/BookingApprovalsPage').then((m) => ({ default: m.BookingApprovalsPage })),
)
const FacilitiesPage = lazy(() =>
  import('./facilities/FacilitiesPage').then((m) => ({ default: m.FacilitiesPage })),
)
const MyBookingsPage = lazy(() =>
  import('./facilities/MyBookingsPage').then((m) => ({ default: m.MyBookingsPage })),
)

const ComposeAnnouncementPage = lazy(() =>
  import('./community/ComposeAnnouncementPage').then((m) => ({
    default: m.ComposeAnnouncementPage,
  })),
)
const EventsPage = lazy(() =>
  import('./community/EventsPage').then((m) => ({ default: m.EventsPage })),
)
const FeedPage = lazy(() => import('./community/FeedPage').then((m) => ({ default: m.FeedPage })))
const ManageEventsPage = lazy(() =>
  import('./community/ManageEventsPage').then((m) => ({ default: m.ManageEventsPage })),
)

const GuardConsolePage = lazy(() =>
  import('./visitors/GuardConsolePage').then((m) => ({ default: m.GuardConsolePage })),
)
const MyVisitorsPage = lazy(() =>
  import('./visitors/MyVisitorsPage').then((m) => ({ default: m.MyVisitorsPage })),
)
const PreRegisterPage = lazy(() =>
  import('./visitors/PreRegisterPage').then((m) => ({ default: m.PreRegisterPage })),
)

const Property = lazy(() => import('./property/Property').then((m) => ({ default: m.Property })))
const Household = lazy(() => import('./people/Household').then((m) => ({ default: m.Household })))
const Residents = lazy(() => import('./people/Residents').then((m) => ({ default: m.Residents })))
const Roles = lazy(() => import('./people/Roles').then((m) => ({ default: m.Roles })))
const Users = lazy(() => import('./people/Users').then((m) => ({ default: m.Users })))

function RouteFallback() {
  return (
    <SurfaceCard>
      <Skeleton lines={5} />
    </SurfaceCard>
  )
}

function lazyRoute(element: React.ReactNode) {
  return <Suspense fallback={<RouteFallback />}>{element}</Suspense>
}

export function App() {
  const { t } = useTranslation()
  const session = useSession()
  const [changed, setChanged] = useState(false)
  const [logoutUnconfirmed, setLogoutUnconfirmed] = useState(false)

  return (
    <MotionProvider>
      {session.kind === 'bootstrapping' ? (
        <main className="auth-screen">
          <p role="status">{t('loading')}</p>
        </main>
      ) : session.kind === 'password-required' ? (
        <Routes>
          <Route
            path="/password"
            element={
              <Password
                onChanged={() => setChanged(true)}
                onLogoutUnconfirmed={() => setLogoutUnconfirmed(true)}
              />
            }
          />
          <Route path="*" element={<Navigate to="/password" replace />} />
        </Routes>
      ) : session.kind === 'signed-out' ? (
        <Routes>
          <Route
            path="/login"
            element={
              <Login
                changed={changed}
                logoutUnconfirmed={logoutUnconfirmed}
                onSubmit={() => {
                  setChanged(false)
                  setLogoutUnconfirmed(false)
                }}
              />
            }
          />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      ) : (
        <Routes>
          <Route element={<AppShell onLogoutUnconfirmed={() => setLogoutUnconfirmed(true)} />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/login" element={<Navigate to="/dashboard" replace />} />
            <Route path="/password" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route
              path="/people/users"
              element={
                browserSession.can('USER_MANAGE')
                  ? lazyRoute(<Users />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/people/roles"
              element={
                browserSession.can('ROLE_MANAGE')
                  ? lazyRoute(<Roles />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/people/residents"
              element={
                browserSession.can('RESIDENT_READ_ALL') || browserSession.can('RESIDENT_MANAGE')
                  ? lazyRoute(<Residents />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/people/family"
              element={
                browserSession.can('FAMILY_MANAGE_OWN')
                  ? lazyRoute(<Household />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/finance/bills"
              element={
                browserSession.can('BILL_READ_ALL') ||
                browserSession.can('BILL_MANAGE') ||
                browserSession.can('PAYMENT_RECORD')
                  ? lazyRoute(<Bills />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/finance/my-bills"
              element={
                browserSession.can('BILL_READ_OWN') || browserSession.can('PAYMENT_READ_OWN')
                  ? lazyRoute(<MyBills />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/finance/payment-methods"
              element={
                browserSession.can('PAYMENT_METHOD_MANAGE')
                  ? lazyRoute(<PaymentMethods />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/complaints"
              element={
                browserSession.can('COMPLAINT_READ_ALL') || browserSession.can('COMPLAINT_PROGRESS')
                  ? lazyRoute(<ComplaintQueue />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/complaints/my"
              element={
                browserSession.can('COMPLAINT_READ_OWN') || browserSession.can('COMPLAINT_CREATE_OWN')
                  ? lazyRoute(<MyComplaints />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/complaints/new"
              element={
                browserSession.can('COMPLAINT_CREATE_OWN') || browserSession.can('COMPLAINT_PROGRESS')
                  ? lazyRoute(<SubmitComplaint />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/complaints/categories"
              element={
                browserSession.can('COMPLAINT_CATEGORY_MANAGE')
                  ? lazyRoute(<ComplaintCategories />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/complaints/:id"
              element={
                browserSession.can('COMPLAINT_READ_ALL') ||
                browserSession.can('COMPLAINT_READ_OWN') ||
                browserSession.can('COMPLAINT_PROGRESS')
                  ? lazyRoute(<ComplaintDetail />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/maintenance"
              element={
                browserSession.can('MAINTENANCE_READ_ALL') ||
                browserSession.can('MAINTENANCE_PROGRESS')
                  ? lazyRoute(<RequestQueue />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/maintenance/my"
              element={
                browserSession.can('MAINTENANCE_READ_OWN') ||
                browserSession.can('MAINTENANCE_CREATE_OWN')
                  ? lazyRoute(<MyRequests />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/maintenance/new"
              element={
                browserSession.can('MAINTENANCE_CREATE_OWN') ||
                browserSession.can('MAINTENANCE_PROGRESS')
                  ? lazyRoute(<SubmitRequest />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/maintenance/:id"
              element={
                browserSession.can('MAINTENANCE_READ_ALL') ||
                browserSession.can('MAINTENANCE_READ_OWN') ||
                browserSession.can('MAINTENANCE_PROGRESS')
                  ? lazyRoute(<RequestDetail />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/facilities"
              element={
                browserSession.can('FACILITY_READ')
                  ? lazyRoute(<FacilitiesPage />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/facilities/book"
              element={
                browserSession.can('BOOKING_CREATE_OWN')
                  ? lazyRoute(<BookFacilityPage />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/facilities/my-bookings"
              element={
                browserSession.can('BOOKING_READ_OWN')
                  ? lazyRoute(<MyBookingsPage />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/facilities/approvals"
              element={
                browserSession.can('BOOKING_READ_ALL') || browserSession.can('BOOKING_APPROVE')
                  ? lazyRoute(<BookingApprovalsPage />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/community"
              element={
                browserSession.can('ANNOUNCEMENT_READ')
                  ? lazyRoute(<FeedPage />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/community/compose"
              element={
                browserSession.can('ANNOUNCEMENT_MANAGE')
                  ? lazyRoute(<ComposeAnnouncementPage />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/community/events"
              element={
                browserSession.can('EVENT_READ')
                  ? lazyRoute(<EventsPage />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/community/events/manage"
              element={
                browserSession.can('EVENT_MANAGE')
                  ? lazyRoute(<ManageEventsPage />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/visitors/pre-register"
              element={
                browserSession.can('VISITOR_PREREG_CREATE_OWN')
                  ? lazyRoute(<PreRegisterPage />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/visitors/my"
              element={
                browserSession.can('VISITOR_PREREG_READ_OWN')
                  ? lazyRoute(<MyVisitorsPage />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/visitors/guard"
              element={
                browserSession.can('VISITOR_READ_ONSITE') ||
                browserSession.can('VISITOR_CHECKIN') ||
                browserSession.can('VISITOR_CHECKOUT')
                  ? lazyRoute(<GuardConsolePage />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/notifications"
              element={
                browserSession.can('NOTIFICATION_READ_OWN')
                  ? lazyRoute(<NotificationsPage />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/finance/arrears"
              element={
                browserSession.can('BILL_READ_ALL')
                  ? lazyRoute(<ArrearsPage />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route
              path="/property"
              element={
                browserSession.can('BLOCK_MANAGE') || browserSession.can('UNIT_READ_ALL')
                  ? lazyRoute(<Property />)
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      )}
    </MotionProvider>
  )
}
