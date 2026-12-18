import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, NavLink, Outlet, useLocation } from 'react-router-dom'
import { browserSession, useSession } from '../auth/browser'
import { LanguageSwitcher } from '../components/LanguageSwitcher'
import { NotificationBell } from '../components/NotificationBell'
import {
  BaitiEmblem,
  ErrorBoundary,
  LogOutIcon,
  MenuIcon,
  MoreHorizontalIcon,
  SlideOverDrawer,
} from '../components/ui'
import {
  NAV_ICONS,
  NAV_ITEMS,
  detectSurface,
  groupNavItems,
  type NavItemDef,
} from './navigation'

function NavItemLink({ item, showIcon = true }: { item: NavItemDef; showIcon?: boolean }) {
  const { t } = useTranslation()
  const Icon = NAV_ICONS[item.icon]
  return (
    <NavLink
      to={item.to}
      end={item.end}
      className={({ isActive }) => (isActive ? 'bt-nav-link active' : 'bt-nav-link')}
    >
      {showIcon && <Icon size={17} />}
      <span>{t(item.labelKey)}</span>
    </NavLink>
  )
}

/** Three-surface adaptive navigation shell (Staff Console, Resident Mobile-first, Guard Kiosk). */
export function AppShell({ onLogoutUnconfirmed }: { onLogoutUnconfirmed: () => void }) {
  const { t } = useTranslation()
  const session = useSession()
  const location = useLocation()
  const [pending, setPending] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    setDrawerOpen(false)
  }, [location.pathname])

  if (session.kind !== 'signed-in') return <Navigate to="/login" replace />

  const surface = detectSurface((permission) => browserSession.can(permission))
  const visibleItems = NAV_ITEMS.filter((item) => item.visible((p) => browserSession.can(p)))
  const grouped = groupNavItems(visibleItems)

  const mobilePrimary = visibleItems.filter((item) => item.mobilePrimary).slice(0, 3)
  const primaryIds = new Set(mobilePrimary.map((item) => item.id))
  const mobileSecondary = visibleItems.filter((item) => !primaryIds.has(item.id))

  async function handleSignOut() {
    setPending(true)
    try {
      await browserSession.signOut()
    } catch {
      onLogoutUnconfirmed()
    }
  }

  function renderGroupedLinks() {
    return grouped.map(({ group, items }) => (
      <div className="bt-nav-group" key={group}>
        <p className="bt-nav-group-label">{t(`nav.${group}`)}</p>
        <div className="bt-nav-group-list">
          {items.map((item) => (
            <NavItemLink key={item.id} item={item} />
          ))}
        </div>
      </div>
    ))
  }

  if (surface === 'console') {
    return (
      <div className="layout bt-shell-console" data-surface={surface}>
        <a className="skip-link" href="#main-content">
          {t('skipToContent')}
        </a>
        <aside className="bt-sidebar">
          <div className="bt-sidebar-brand">
            <Link className="brand" to="/dashboard">
              <BaitiEmblem size={24} />
              <span>{t('brand')}</span>
            </Link>
          </div>
          <nav className="bt-sidebar-nav" aria-label={t('workspace')}>
            {renderGroupedLinks()}
          </nav>
        </aside>

        <div className="bt-main-column">
          <header className="bt-topbar">
            <div className="bt-topbar-left">
              <button
                type="button"
                className="secondary bt-mobile-menu-trigger"
                aria-label={t('nav.menu')}
                onClick={() => setDrawerOpen(true)}
              >
                <MenuIcon size={18} />
                <span>{t('nav.menu')}</span>
              </button>
              <span className="bt-tenant-pill mono">{session.slug}</span>
            </div>
            <div className="bt-topbar-actions">
              <span className="bt-user-chip">
                <span className="bt-user-name">{session.user.name}</span>
                <span className="bt-user-role">{session.user.role}</span>
              </span>
              <LanguageSwitcher />
              <NotificationBell />
              <button type="button" className="secondary" disabled={pending} onClick={handleSignOut}>
                <LogOutIcon size={16} />
                <span>{t(pending ? 'logoutPending' : 'logout')}</span>
              </button>
            </div>
          </header>

          <main id="main-content" className="content" tabIndex={-1}>
            <ErrorBoundary>
              <Outlet />
            </ErrorBoundary>
          </main>
        </div>

        <SlideOverDrawer
          open={drawerOpen}
          title={t('workspace')}
          onClose={() => setDrawerOpen(false)}
        >
          <div className="bt-drawer-nav">{renderGroupedLinks()}</div>
        </SlideOverDrawer>
      </div>
    )
  }

  return (
    <div
      className={surface === 'guard' ? 'layout bt-shell-guard' : 'layout bt-shell-resident'}
      data-surface={surface}
    >
      <a className="skip-link" href="#main-content">
        {t('skipToContent')}
      </a>
      <header className="header bt-header-surface">
        <div className="bt-header-brand-group">
          <Link className="brand" to="/dashboard">
            <BaitiEmblem size={24} />
            <span>{t('brand')}</span>
          </Link>
          <span className="bt-tenant-pill mono">{session.slug}</span>
        </div>

        <nav
          className={surface === 'resident' ? 'bt-resident-desktop-nav' : 'bt-guard-nav'}
          aria-label={t('workspace')}
        >
          {visibleItems.map((item) => (
            <NavItemLink key={item.id} item={item} showIcon={surface === 'guard'} />
          ))}
        </nav>

        <div className="bt-topbar-actions">
          <span className="bt-user-chip">
            <span className="bt-user-name">{session.user.name}</span>
            <span className="bt-user-role">{session.user.role}</span>
          </span>
          <LanguageSwitcher />
          <NotificationBell />
          <button type="button" className="secondary" disabled={pending} onClick={handleSignOut}>
            <LogOutIcon size={16} />
            <span>{t(pending ? 'logoutPending' : 'logout')}</span>
          </button>
        </div>
      </header>

      <main id="main-content" className="content" tabIndex={-1}>
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>

      {surface === 'resident' && (
        <>
          <nav className="bt-mobile-tabbar" aria-label={t('nav.mobileMenu')}>
            {mobilePrimary.map((item) => {
              const Icon = NAV_ICONS[item.icon]
              return (
                <NavLink
                  key={item.id}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => (isActive ? 'bt-tab-link active' : 'bt-tab-link')}
                >
                  <Icon size={20} />
                  <span>{t(item.labelKey)}</span>
                </NavLink>
              )
            })}
            {mobileSecondary.length > 0 && (
              <button
                type="button"
                className="bt-tab-more secondary"
                aria-expanded={drawerOpen}
                onClick={() => setDrawerOpen(true)}
              >
                <MoreHorizontalIcon size={20} />
                <span>{t('nav.more')}</span>
              </button>
            )}
          </nav>

          <SlideOverDrawer
            open={drawerOpen}
            title={t('nav.more')}
            onClose={() => setDrawerOpen(false)}
          >
            <div className="bt-drawer-nav">
              {groupNavItems(mobileSecondary).map(({ group, items }) => (
                <div className="bt-nav-group" key={group}>
                  <p className="bt-nav-group-label">{t(`nav.${group}`)}</p>
                  <div className="bt-nav-group-list">
                    {items.map((item) => (
                      <NavItemLink key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SlideOverDrawer>
        </>
      )}
    </div>
  )
}
