import {
  useEffect,
  useId,
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react'
import { AnimatePresence, m } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { EASE_OUT_QUART, SPRING_SNAPPY } from '../motion/MotionProvider'
import { CloseIcon } from './Icons'

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function useModalContainment(
  open: boolean,
  pending: boolean,
  onDismiss: () => void,
  panelRef: React.RefObject<HTMLDivElement | null>,
) {
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const wasOpenRef = useRef(false)

  useEffect(() => {
    if (open && !wasOpenRef.current) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null
    }
    if (!open && wasOpenRef.current) {
      const target = previousFocusRef.current
      previousFocusRef.current = null
      if (target?.isConnected) target.focus()
    }
    wasOpenRef.current = open
  }, [open])

  useEffect(() => {
    if (!open) return
    const priorOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => {
      const panel = panelRef.current
      if (!panel) return
      const firstFocusable = panel.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)
      ;(firstFocusable ?? panel).focus()
    }, 0)

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && !pending) {
        event.preventDefault()
        onDismiss()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = priorOverflow
    }
  }, [open, pending, onDismiss, panelRef])

  return function trapTabKey(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Tab' || !panelRef.current) return
    const focusables = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
    )
    if (focusables.length === 0) {
      event.preventDefault()
      return
    }
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }
}

type ConfirmDialogProps = {
  open: boolean
  title: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  tone?: 'primary' | 'danger'
  pending?: boolean
  error?: ReactNode
  onCancel: () => void
  onConfirm: () => void
}

/** Accessible confirmation modal with focus trapping, Escape handling, and focus restoration. */
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel,
  tone = 'primary',
  pending = false,
  error,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  const { t } = useTranslation()
  const headingId = useId()
  const panelRef = useRef<HTMLDivElement | null>(null)
  const trapTab = useModalContainment(open, pending, onCancel, panelRef)

  return (
    <AnimatePresence>
      {open && (
        <m.div
          className="bt-dialog-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, pointerEvents: 'none' }}
          transition={{ duration: 0.14, ease: EASE_OUT_QUART }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !pending) onCancel()
          }}
        >
          <m.div
            ref={panelRef}
            className="bt-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={headingId}
            tabIndex={-1}
            onKeyDown={trapTab}
            initial={{ opacity: 0, scale: 0.97, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 4 }}
            transition={SPRING_SNAPPY}
          >
            <div className="bt-dialog-header">
              <h2 id={headingId}>{title}</h2>
            </div>
            <div className="bt-dialog-body">
              {description && <p className="muted">{description}</p>}
              {error}
              <div className="row">
                <button
                  type="button"
                  className="secondary"
                  disabled={pending}
                  onClick={onCancel}
                >
                  {cancelLabel ?? t('cancel')}
                </button>
                <button
                  type="button"
                  className={tone === 'danger' ? 'danger' : undefined}
                  disabled={pending}
                  onClick={onConfirm}
                >
                  {confirmLabel ?? t('confirm')}
                </button>
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}

type SlideOverDrawerProps = {
  open: boolean
  title: string
  pending?: boolean
  onClose: () => void
  children: ReactNode
}

/** Accessible right-edge slide-over workspace drawer for forms and detail trails. */
export function SlideOverDrawer({
  open,
  title,
  pending = false,
  onClose,
  children,
}: SlideOverDrawerProps) {
  const { t } = useTranslation()
  const headingId = useId()
  const panelRef = useRef<HTMLDivElement | null>(null)
  const trapTab = useModalContainment(open, pending, onClose, panelRef)

  return (
    <AnimatePresence>
      {open && (
        <m.div
          className="bt-dialog-backdrop"
          data-variant="drawer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, pointerEvents: 'none' }}
          transition={{ duration: 0.14, ease: EASE_OUT_QUART }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !pending) onClose()
          }}
        >
          <m.div
            ref={panelRef}
            className="bt-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby={headingId}
            tabIndex={-1}
            onKeyDown={trapTab}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={SPRING_SNAPPY}
          >
            <div className="bt-dialog-header">
              <h2 id={headingId}>{title}</h2>
              <button
                type="button"
                className="secondary"
                disabled={pending}
                aria-label={t('close')}
                onClick={onClose}
              >
                <CloseIcon size={16} />
              </button>
            </div>
            <div className="bt-dialog-body">{children}</div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
