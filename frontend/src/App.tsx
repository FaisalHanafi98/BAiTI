import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, NavLink, Outlet, Route, Routes } from 'react-router-dom'
import { ErrorBoundary } from './components/ui'
import { MotionProvider } from './components/motion/MotionProvider'
import { browserSession, useSession } from './auth/browser'
import { Login, Password } from './auth/Forms'
import { ComplaintCategories } from './complaints/ComplaintCategories'
import { ComplaintDetail } from './complaints/ComplaintDetail'
import { ComplaintQueue } from './complaints/ComplaintQueue'
import { MyComplaints } from './complaints/MyComplaints'
import { SubmitComplaint } from './complaints/SubmitComplaint'
import { Dashboard } from './dashboard/Dashboard'
import { MyRequests } from './maintenance/MyRequests'
import { RequestDetail } from './maintenance/RequestDetail'
import { RequestQueue } from './maintenance/RequestQueue'
import { SubmitRequest } from './maintenance/SubmitRequest'
import { Bills } from './finance/Bills'
import { ArrearsPage } from './finance/ArrearsPage'
import { MyBills } from './finance/MyBills'
import { PaymentMethods } from './finance/PaymentMethods'
import { NotificationBell } from './components/NotificationBell'
import { NotificationsPage } from './system/NotificationsPage'
import { BookFacilityPage } from './facilities/BookFacilityPage'
import { BookingApprovalsPage } from './facilities/BookingApprovalsPage'
import { FacilitiesPage } from './facilities/FacilitiesPage'
import { MyBookingsPage } from './facilities/MyBookingsPage'
import { ComposeAnnouncementPage } from './community/ComposeAnnouncementPage'
import { EventsPage } from './community/EventsPage'
import { FeedPage } from './community/FeedPage'
import { ManageEventsPage } from './community/ManageEventsPage'
import { GuardConsolePage } from './visitors/GuardConsolePage'
import { MyVisitorsPage } from './visitors/MyVisitorsPage'
import { PreRegisterPage } from './visitors/PreRegisterPage'
import { Property } from './property/Property'
import { Household } from './people/Household'
import { Residents } from './people/Residents'
import { Roles } from './people/Roles'
import { Users } from './people/Users'

function Layout({ onLogoutUnconfirmed }: { onLogoutUnconfirmed: () => void }) {
  const { t } = useTranslation()
  const [pending, setPending] = useState(false)
  const session = useSession()
  if (session.kind !== 'signed-in') return <Navigate to="/login" replace />
  const showProperty = browserSession.can('BLOCK_MANAGE') || browserSession.can('UNIT_READ_ALL')
  const showResidents = browserSession.can('RESIDENT_READ_ALL') || browserSession.can('RESIDENT_MANAGE')
  const showBills = browserSession.can('BILL_READ_ALL') || browserSession.can('BILL_MANAGE') || browserSession.can('PAYMENT_RECORD')
  const showMyBills = browserSession.can('BILL_READ_OWN') || browserSession.can('PAYMENT_READ_OWN')
  const showComplaintsQueue = browserSession.can('COMPLAINT_READ_ALL') || browserSession.can('COMPLAINT_PROGRESS')
  const showMyComplaints = browserSession.can('COMPLAINT_READ_OWN') || browserSession.can('COMPLAINT_CREATE_OWN')
  const showMaintenanceQueue = browserSession.can('MAINTENANCE_READ_ALL') || browserSession.can('MAINTENANCE_PROGRESS')
  const showMyMaintenance = browserSession.can('MAINTENANCE_READ_OWN') || browserSession.can('MAINTENANCE_CREATE_OWN')
  const showFacilities = browserSession.can('FACILITY_READ')
  const showBookFacility = browserSession.can('BOOKING_CREATE_OWN')
  const showMyBookings = browserSession.can('BOOKING_READ_OWN')
  const showBookingApprovals = browserSession.can('BOOKING_READ_ALL') || browserSession.can('BOOKING_APPROVE')
  const showAnnouncements = browserSession.can('ANNOUNCEMENT_READ')
  const showEvents = browserSession.can('EVENT_READ')
  const showMyVisitors = browserSession.can('VISITOR_PREREG_READ_OWN') || browserSession.can('VISITOR_PREREG_CREATE_OWN')
  const showGuardConsole = browserSession.can('VISITOR_READ_ONSITE') || browserSession.can('VISITOR_CHECKIN') || browserSession.can('VISITOR_CHECKOUT')
  return <div className="layout">
    <header className="header">
      <Link className="brand" to="/dashboard">{t('brand')}</Link>
      <nav aria-label={t('workspace')}>
        <NavLink to="/dashboard">{t('dashboard')}</NavLink>
        {showProperty && <NavLink to="/property">{t('property')}</NavLink>}
        {browserSession.can('USER_MANAGE') && <NavLink to="/people/users">{t('people.users')}</NavLink>}
        {browserSession.can('ROLE_MANAGE') && <NavLink to="/people/roles">{t('people.roles')}</NavLink>}
        {showResidents && <NavLink to="/people/residents">{t('people.residents')}</NavLink>}
        {browserSession.can('FAMILY_MANAGE_OWN') && <NavLink to="/people/family">{t('people.household')}</NavLink>}
        {showBills && <NavLink to="/finance/bills">{t('finance.bills')}</NavLink>}
        {browserSession.can('BILL_READ_ALL') && <NavLink to="/finance/arrears">{t('arrearsView.title')}</NavLink>}
        {showMyBills && <NavLink to="/finance/my-bills">{t('finance.myBills')}</NavLink>}
        {browserSession.can('PAYMENT_METHOD_MANAGE') && <NavLink to="/finance/payment-methods">{t('finance.paymentMethods')}</NavLink>}
        {showComplaintsQueue && <NavLink to="/complaints" end>{t('complaints.queue')}</NavLink>}
        {showMyComplaints && <NavLink to="/complaints/my">{t('complaints.myComplaints')}</NavLink>}
        {browserSession.can('COMPLAINT_CATEGORY_MANAGE') && <NavLink to="/complaints/categories">{t('complaints.categories')}</NavLink>}
        {showMaintenanceQueue && <NavLink to="/maintenance" end>{t('maintenance.queue')}</NavLink>}
        {showMyMaintenance && <NavLink to="/maintenance/my">{t('maintenance.myRequests')}</NavLink>}
        {showFacilities && <NavLink to="/facilities" end>{t('facilities.catalogue')}</NavLink>}
        {showBookFacility && <NavLink to="/facilities/book">{t('facilities.bookFacility')}</NavLink>}
        {showMyBookings && <NavLink to="/facilities/my-bookings">{t('facilities.myBookings')}</NavLink>}
        {showBookingApprovals && <NavLink to="/facilities/approvals">{t('facilities.approvals')}</NavLink>}
        {showAnnouncements && <NavLink to="/community" end>{t('communityHub.feed')}</NavLink>}
        {showEvents && <NavLink to="/community/events">{t('communityHub.events')}</NavLink>}
        {showMyVisitors && <NavLink to="/visitors/my">{t('visitors.myVisitors')}</NavLink>}
        {showGuardConsole && <NavLink to="/visitors/guard">{t('visitors.guardConsole')}</NavLink>}
      </nav>
      <NotificationBell />
      <button className="secondary" disabled={pending} onClick={async () => {
        setPending(true)
        try { await browserSession.signOut() } catch {
          onLogoutUnconfirmed()
        }
      }}>{t(pending ? 'logoutPending' : 'logout')}</button>
    </header>
    <main className="content"><ErrorBoundary><Outlet /></ErrorBoundary></main>
  </div>
}

export function App() {
  const { t } = useTranslation()
  const session = useSession()
  const [changed, setChanged] = useState(false)
  const [logoutUnconfirmed, setLogoutUnconfirmed] = useState(false)
  return (
    <MotionProvider>
      {session.kind === 'bootstrapping' ? (
        <main className="auth-screen"><p role="status">{t('loading')}</p></main>
      ) : session.kind === 'password-required' ? (
        <Routes>
          <Route path="/password" element={<Password onChanged={() => setChanged(true)} onLogoutUnconfirmed={() => setLogoutUnconfirmed(true)} />} />
          <Route path="*" element={<Navigate to="/password" replace />} />
        </Routes>
      ) : session.kind === 'signed-out' ? (
        <Routes>
          <Route path="/login" element={<Login changed={changed} logoutUnconfirmed={logoutUnconfirmed} onSubmit={() => { setChanged(false); setLogoutUnconfirmed(false) }} />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      ) : (
        <Routes>
          <Route element={<Layout onLogoutUnconfirmed={() => setLogoutUnconfirmed(true)} />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/people/users" element={browserSession.can('USER_MANAGE') ? <Users /> : <Navigate to="/dashboard" replace />} />
            <Route path="/people/roles" element={browserSession.can('ROLE_MANAGE') ? <Roles /> : <Navigate to="/dashboard" replace />} />
            <Route path="/people/residents" element={
              browserSession.can('RESIDENT_READ_ALL') || browserSession.can('RESIDENT_MANAGE')
                ? <Residents /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/people/family" element={browserSession.can('FAMILY_MANAGE_OWN') ? <Household /> : <Navigate to="/dashboard" replace />} />
            <Route path="/finance/bills" element={
              browserSession.can('BILL_READ_ALL') || browserSession.can('BILL_MANAGE') || browserSession.can('PAYMENT_RECORD')
                ? <Bills /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/finance/my-bills" element={
              browserSession.can('BILL_READ_OWN') || browserSession.can('PAYMENT_READ_OWN')
                ? <MyBills /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/finance/payment-methods" element={
              browserSession.can('PAYMENT_METHOD_MANAGE') ? <PaymentMethods /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/complaints" element={
              browserSession.can('COMPLAINT_READ_ALL') || browserSession.can('COMPLAINT_PROGRESS')
                ? <ComplaintQueue /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/complaints/my" element={
              browserSession.can('COMPLAINT_READ_OWN') || browserSession.can('COMPLAINT_CREATE_OWN')
                ? <MyComplaints /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/complaints/new" element={
              browserSession.can('COMPLAINT_CREATE_OWN') || browserSession.can('COMPLAINT_PROGRESS')
                ? <SubmitComplaint /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/complaints/categories" element={
              browserSession.can('COMPLAINT_CATEGORY_MANAGE') ? <ComplaintCategories /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/complaints/:id" element={
              browserSession.can('COMPLAINT_READ_ALL') || browserSession.can('COMPLAINT_READ_OWN') || browserSession.can('COMPLAINT_PROGRESS')
                ? <ComplaintDetail /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/maintenance" element={
              browserSession.can('MAINTENANCE_READ_ALL') || browserSession.can('MAINTENANCE_PROGRESS')
                ? <RequestQueue /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/maintenance/my" element={
              browserSession.can('MAINTENANCE_READ_OWN') || browserSession.can('MAINTENANCE_CREATE_OWN')
                ? <MyRequests /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/maintenance/new" element={
              browserSession.can('MAINTENANCE_CREATE_OWN') || browserSession.can('MAINTENANCE_PROGRESS')
                ? <SubmitRequest /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/maintenance/:id" element={
              browserSession.can('MAINTENANCE_READ_ALL') || browserSession.can('MAINTENANCE_READ_OWN') || browserSession.can('MAINTENANCE_PROGRESS')
                ? <RequestDetail /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/facilities" element={
              browserSession.can('FACILITY_READ')
                ? <FacilitiesPage /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/facilities/book" element={
              browserSession.can('BOOKING_CREATE_OWN')
                ? <BookFacilityPage /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/facilities/my-bookings" element={
              browserSession.can('BOOKING_READ_OWN')
                ? <MyBookingsPage /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/facilities/approvals" element={
              browserSession.can('BOOKING_READ_ALL') || browserSession.can('BOOKING_APPROVE')
                ? <BookingApprovalsPage /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/community" element={
              browserSession.can('ANNOUNCEMENT_READ')
                ? <FeedPage /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/community/compose" element={
              browserSession.can('ANNOUNCEMENT_MANAGE')
                ? <ComposeAnnouncementPage /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/community/events" element={
              browserSession.can('EVENT_READ')
                ? <EventsPage /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/community/events/manage" element={
              browserSession.can('EVENT_MANAGE')
                ? <ManageEventsPage /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/visitors/pre-register" element={
              browserSession.can('VISITOR_PREREG_CREATE_OWN')
                ? <PreRegisterPage /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/visitors/my" element={
              browserSession.can('VISITOR_PREREG_READ_OWN')
                ? <MyVisitorsPage /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/visitors/guard" element={
              browserSession.can('VISITOR_READ_ONSITE') || browserSession.can('VISITOR_CHECKIN') || browserSession.can('VISITOR_CHECKOUT')
                ? <GuardConsolePage /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/notifications" element={
              browserSession.can('NOTIFICATION_READ_OWN')
                ? <NotificationsPage /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/finance/arrears" element={
              browserSession.can('BILL_READ_ALL')
                ? <ArrearsPage /> : <Navigate to="/dashboard" replace />
            } />
            <Route path="/property" element={
              browserSession.can('BLOCK_MANAGE') || browserSession.can('UNIT_READ_ALL')
                ? <Property /> : <Navigate to="/dashboard" replace />
            } />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      )}
    </MotionProvider>
  )
}
