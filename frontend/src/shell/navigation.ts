import type { ComponentType } from 'react'
import {
  BuildingIcon,
  CalendarIcon,
  ClipboardIcon,
  HomeIcon,
  MegaphoneIcon,
  ShieldIcon,
  UsersIcon,
  WalletIcon,
  WrenchIcon,
} from '../components/ui'

export type ShellSurface = 'console' | 'resident' | 'guard'

export type NavGroupKey =
  | 'overview'
  | 'propertyPeople'
  | 'finance'
  | 'operations'
  | 'communityGate'

export type NavIconKey =
  | 'home'
  | 'building'
  | 'users'
  | 'wallet'
  | 'clipboard'
  | 'wrench'
  | 'calendar'
  | 'megaphone'
  | 'shield'

export type NavItemDef = {
  id: string
  to: string
  end?: boolean
  labelKey: string
  group: NavGroupKey
  icon: NavIconKey
  mobilePrimary?: boolean
  visible: (can: (permission: string) => boolean) => boolean
}

export const NAV_ICONS: Record<NavIconKey, ComponentType<{ size?: number }>> = {
  home: HomeIcon,
  building: BuildingIcon,
  users: UsersIcon,
  wallet: WalletIcon,
  clipboard: ClipboardIcon,
  wrench: WrenchIcon,
  calendar: CalendarIcon,
  megaphone: MegaphoneIcon,
  shield: ShieldIcon,
}

export const NAV_GROUP_ORDER: NavGroupKey[] = [
  'overview',
  'propertyPeople',
  'finance',
  'operations',
  'communityGate',
]

export const NAV_ITEMS: NavItemDef[] = [
  {
    id: 'dashboard',
    to: '/dashboard',
    labelKey: 'dashboard',
    group: 'overview',
    icon: 'home',
    mobilePrimary: true,
    visible: () => true,
  },
  {
    id: 'property',
    to: '/property',
    labelKey: 'property',
    group: 'propertyPeople',
    icon: 'building',
    visible: (can) => can('BLOCK_MANAGE') || can('UNIT_READ_ALL'),
  },
  {
    id: 'users',
    to: '/people/users',
    labelKey: 'people.users',
    group: 'propertyPeople',
    icon: 'users',
    visible: (can) => can('USER_MANAGE'),
  },
  {
    id: 'roles',
    to: '/people/roles',
    labelKey: 'people.roles',
    group: 'propertyPeople',
    icon: 'shield',
    visible: (can) => can('ROLE_MANAGE'),
  },
  {
    id: 'residents',
    to: '/people/residents',
    labelKey: 'people.residents',
    group: 'propertyPeople',
    icon: 'users',
    visible: (can) => can('RESIDENT_READ_ALL') || can('RESIDENT_MANAGE'),
  },
  {
    id: 'family',
    to: '/people/family',
    labelKey: 'people.household',
    group: 'propertyPeople',
    icon: 'users',
    visible: (can) => can('FAMILY_MANAGE_OWN'),
  },
  {
    id: 'bills',
    to: '/finance/bills',
    labelKey: 'finance.bills',
    group: 'finance',
    icon: 'wallet',
    visible: (can) => can('BILL_READ_ALL') || can('BILL_MANAGE') || can('PAYMENT_RECORD'),
  },
  {
    id: 'arrears',
    to: '/finance/arrears',
    labelKey: 'arrearsView.title',
    group: 'finance',
    icon: 'wallet',
    visible: (can) => can('BILL_READ_ALL'),
  },
  {
    id: 'myBills',
    to: '/finance/my-bills',
    labelKey: 'finance.myBills',
    group: 'finance',
    icon: 'wallet',
    mobilePrimary: true,
    visible: (can) => can('BILL_READ_OWN') || can('PAYMENT_READ_OWN'),
  },
  {
    id: 'paymentMethods',
    to: '/finance/payment-methods',
    labelKey: 'finance.paymentMethods',
    group: 'finance',
    icon: 'wallet',
    visible: (can) => can('PAYMENT_METHOD_MANAGE'),
  },
  {
    id: 'complaintsQueue',
    to: '/complaints',
    end: true,
    labelKey: 'complaints.queue',
    group: 'operations',
    icon: 'clipboard',
    visible: (can) => can('COMPLAINT_READ_ALL') || can('COMPLAINT_PROGRESS'),
  },
  {
    id: 'myComplaints',
    to: '/complaints/my',
    labelKey: 'complaints.myComplaints',
    group: 'operations',
    icon: 'clipboard',
    mobilePrimary: true,
    visible: (can) => can('COMPLAINT_READ_OWN') || can('COMPLAINT_CREATE_OWN'),
  },
  {
    id: 'complaintCategories',
    to: '/complaints/categories',
    labelKey: 'complaints.categories',
    group: 'operations',
    icon: 'clipboard',
    visible: (can) => can('COMPLAINT_CATEGORY_MANAGE'),
  },
  {
    id: 'maintenanceQueue',
    to: '/maintenance',
    end: true,
    labelKey: 'maintenance.queue',
    group: 'operations',
    icon: 'wrench',
    visible: (can) => can('MAINTENANCE_READ_ALL') || can('MAINTENANCE_PROGRESS'),
  },
  {
    id: 'myMaintenance',
    to: '/maintenance/my',
    labelKey: 'maintenance.myRequests',
    group: 'operations',
    icon: 'wrench',
    visible: (can) => can('MAINTENANCE_READ_OWN') || can('MAINTENANCE_CREATE_OWN'),
  },
  {
    id: 'facilities',
    to: '/facilities',
    end: true,
    labelKey: 'facilities.catalogue',
    group: 'communityGate',
    icon: 'calendar',
    visible: (can) => can('FACILITY_READ'),
  },
  {
    id: 'bookFacility',
    to: '/facilities/book',
    labelKey: 'facilities.bookFacility',
    group: 'communityGate',
    icon: 'calendar',
    visible: (can) => can('BOOKING_CREATE_OWN'),
  },
  {
    id: 'myBookings',
    to: '/facilities/my-bookings',
    labelKey: 'facilities.myBookings',
    group: 'communityGate',
    icon: 'calendar',
    visible: (can) => can('BOOKING_READ_OWN'),
  },
  {
    id: 'bookingApprovals',
    to: '/facilities/approvals',
    labelKey: 'facilities.approvals',
    group: 'communityGate',
    icon: 'calendar',
    visible: (can) => can('BOOKING_READ_ALL') || can('BOOKING_APPROVE'),
  },
  {
    id: 'announcements',
    to: '/community',
    end: true,
    labelKey: 'communityHub.feed',
    group: 'communityGate',
    icon: 'megaphone',
    visible: (can) => can('ANNOUNCEMENT_READ'),
  },
  {
    id: 'events',
    to: '/community/events',
    labelKey: 'communityHub.events',
    group: 'communityGate',
    icon: 'calendar',
    visible: (can) => can('EVENT_READ'),
  },
  {
    id: 'myVisitors',
    to: '/visitors/my',
    labelKey: 'visitors.myVisitors',
    group: 'communityGate',
    icon: 'shield',
    visible: (can) => can('VISITOR_PREREG_READ_OWN') || can('VISITOR_PREREG_CREATE_OWN'),
  },
  {
    id: 'guardConsole',
    to: '/visitors/guard',
    labelKey: 'visitors.guardConsole',
    group: 'communityGate',
    icon: 'shield',
    visible: (can) =>
      can('VISITOR_READ_ONSITE') || can('VISITOR_CHECKIN') || can('VISITOR_CHECKOUT'),
  },
]

/** Classifies the signed-in session into Console (Staff), Guard (Gatehouse), or Resident UI surfaces. */
export function detectSurface(can: (permission: string) => boolean): ShellSurface {
  const hasConsoleCapability =
    can('BLOCK_MANAGE') ||
    can('USER_MANAGE') ||
    can('ROLE_MANAGE') ||
    can('RESIDENT_MANAGE') ||
    can('RESIDENT_READ_ALL') ||
    can('BILL_MANAGE') ||
    can('BILL_READ_ALL') ||
    can('PAYMENT_RECORD') ||
    can('PAYMENT_METHOD_MANAGE') ||
    can('COMPLAINT_READ_ALL') ||
    can('COMPLAINT_PROGRESS') ||
    can('COMPLAINT_CATEGORY_MANAGE') ||
    can('MAINTENANCE_READ_ALL') ||
    can('MAINTENANCE_PROGRESS') ||
    can('BOOKING_READ_ALL') ||
    can('BOOKING_APPROVE') ||
    can('FACILITY_MANAGE') ||
    can('ANNOUNCEMENT_MANAGE') ||
    can('EVENT_MANAGE')

  if (hasConsoleCapability) return 'console'

  const hasGuardCapability =
    can('VISITOR_READ_ONSITE') || can('VISITOR_CHECKIN') || can('VISITOR_CHECKOUT')

  if (hasGuardCapability) return 'guard'

  return 'resident'
}

export function groupNavItems(items: NavItemDef[]) {
  const byGroup = new Map<NavGroupKey, NavItemDef[]>()
  for (const key of NAV_GROUP_ORDER) byGroup.set(key, [])
  for (const item of items) {
    byGroup.get(item.group)?.push(item)
  }
  return NAV_GROUP_ORDER.map((group) => ({
    group,
    items: byGroup.get(group) ?? [],
  })).filter((entry) => entry.items.length > 0)
}
