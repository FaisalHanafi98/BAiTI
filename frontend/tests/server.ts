import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'

export const server = setupServer(
  http.get('*/api/dashboard', () =>
    HttpResponse.json({
      role: 'User',
      view: 'RESIDENT',
      resident: { outstandingBalance: '0.00', openBills: 0, openComplaints: 0, openMaintenance: 0 },
      unreadNotifications: 0,
      recentActivity: [],
    }),
  ),
  http.get('*/api/notifications/unread-count', () => HttpResponse.json({ count: 0 })),
)
