import { useId, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { m } from 'motion/react'
import { useForm, type UseFormRegisterReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { describeError } from '../api/errors'
import { SPRING_GENTLE } from '../components/motion/MotionProvider'
import {
  BaitiEmblem,
  Callout,
  CheckIcon,
  EyeIcon,
  EyeOffIcon,
} from '../components/ui'
import { LanguageSwitcher } from '../components/LanguageSwitcher'
import { browserSession } from './browser'

const loginSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'errors.community'),
  email: z.email('errors.email').max(320, 'errors.email'),
  password: z.string().min(1, 'errors.required').max(72, 'errors.passwordLength'),
})

function hasPasswordComplexity(value: string) {
  return (
    /\p{Lu}/u.test(value) &&
    /\p{Ll}/u.test(value) &&
    /\p{Nd}/u.test(value) &&
    /[^\p{L}\p{N}\s]/u.test(value) &&
    !/\s/u.test(value)
  )
}

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'errors.required'),
    newPassword: z
      .string()
      .min(8, 'errors.passwordLength')
      .refine((value) => new TextEncoder().encode(value).length <= 72, 'errors.passwordLength')
      .refine(hasPasswordComplexity, 'errors.passwordComplexity'),
    confirmPassword: z.string(),
  })
  .refine((value) => value.newPassword === value.confirmPassword, {
    path: ['confirmPassword'],
    message: 'errors.passwordMatch',
  })
  .refine((value) => value.newPassword !== value.currentPassword, {
    path: ['newPassword'],
    message: 'errors.passwordDifferent',
  })

function PasswordInput({
  label,
  error,
  errorId,
  autoComplete,
  registration,
}: {
  label: string
  error?: string
  errorId: string
  autoComplete: string
  registration: UseFormRegisterReturn
}) {
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false)
  const inputId = useId()

  return (
    <div className="bt-field">
      <label htmlFor={inputId}>{label}</label>
      <div className="bt-input-with-action">
        <input
          id={inputId}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          {...registration}
        />
        <button
          type="button"
          className="secondary bt-pwd-toggle"
          aria-label={t(visible ? 'hidePassword' : 'showPassword')}
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? <EyeOffIcon size={17} /> : <EyeIcon size={17} />}
        </button>
      </div>
      {error && (
        <span className="error" id={errorId}>
          {t(error)}
        </span>
      )}
    </div>
  )
}

function PasswordRulesChecklist({ value }: { value: string }) {
  const { t } = useTranslation()
  const bytes = new TextEncoder().encode(value).length
  const rules = [
    { key: 'minLength', met: value.length >= 8 },
    { key: 'maxBytes', met: value.length > 0 && bytes <= 72 },
    { key: 'upperLower', met: /\p{Lu}/u.test(value) && /\p{Ll}/u.test(value) },
    { key: 'digitSymbol', met: /\p{Nd}/u.test(value) && /[^\p{L}\p{N}\s]/u.test(value) },
    { key: 'noSpaces', met: value.length > 0 && !/\s/u.test(value) },
  ]

  return (
    <div className="bt-pwd-rules" aria-label={t('passwordRules.title')}>
      <p className="bt-pwd-rules-title">{t('passwordRules.title')}</p>
      <ul>
        {rules.map((rule) => (
          <li
            key={rule.key}
            data-met={rule.met}
            data-testid={rule.met ? 'pwd-rule-met' : 'pwd-rule-unmet'}
          >
            <span className="bt-pwd-rule-indicator" aria-hidden="true">
              {rule.met && <CheckIcon size={13} />}
            </span>
            <span>{t(`passwordRules.${rule.key}`)}</span>
            <span className="sr-only">
              {t(rule.met ? 'passwordRules.met' : 'passwordRules.unmet')}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Login({
  changed,
  logoutUnconfirmed,
  onSubmit,
}: {
  changed: boolean
  logoutUnconfirmed: boolean
  onSubmit: () => void
}) {
  const { t } = useTranslation()
  const [failure, setFailure] = useState<ReturnType<typeof describeError>>()
  const form = useForm<z.infer<typeof loginSchema>>({ resolver: zodResolver(loginSchema) })
  const slugError = form.formState.errors.slug?.message
  const emailError = form.formState.errors.email?.message
  const passwordError = form.formState.errors.password?.message

  return (
    <main className="auth-screen">
      <m.section
        className="card auth-card"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SPRING_GENTLE}
      >
        <div className="bt-auth-header">
          <div className="row between">
            <span className="bt-auth-brand">
              <BaitiEmblem size={28} />
              <span className="eyebrow">{t('brand')}</span>
            </span>
            <LanguageSwitcher />
          </div>
          <h1>{t('signIn')}</h1>
          <p className="muted">{t('loginHelp')}</p>
        </div>

        {changed && (
          <Callout tone="notice" role="status">
            {t('passwordChanged')}
          </Callout>
        )}
        {logoutUnconfirmed && (
          <Callout tone="warning" role="status">
            {t('logoutUnconfirmed')}
          </Callout>
        )}
        {failure && (
          <Callout tone="danger" role="alert">
            {t(failure.key, failure)}
          </Callout>
        )}

        <form
          noValidate
          onSubmit={form.handleSubmit(async ({ slug, ...credentials }) => {
            onSubmit()
            setFailure(undefined)
            try {
              await browserSession.signIn(slug, credentials)
            } catch (error) {
              setFailure(describeError(error, 'signIn'))
            }
          })}
        >
          <div>
            <label>
              {t('community')}
              <input
                type="text"
                autoComplete="organization"
                aria-invalid={!!slugError}
                aria-describedby={slugError ? 'slug-error' : undefined}
                {...form.register('slug')}
              />
            </label>
            {slugError && (
              <span className="error" id="slug-error">
                {t(slugError)}
              </span>
            )}
          </div>

          <div>
            <label>
              {t('email')}
              <input
                type="email"
                autoComplete="username"
                aria-invalid={!!emailError}
                aria-describedby={emailError ? 'email-error' : undefined}
                {...form.register('email')}
              />
            </label>
            {emailError && (
              <span className="error" id="email-error">
                {t(emailError)}
              </span>
            )}
          </div>

          <PasswordInput
            label={t('password')}
            error={passwordError}
            errorId="password-error"
            autoComplete="current-password"
            registration={form.register('password')}
          />

          <div className="bt-auth-actions">
            <button disabled={form.formState.isSubmitting}>
              {t(form.formState.isSubmitting ? 'signingIn' : 'signIn')}
            </button>
          </div>
        </form>
      </m.section>
    </main>
  )
}

export function Password({
  onChanged,
  onLogoutUnconfirmed,
}: {
  onChanged: () => void
  onLogoutUnconfirmed: () => void
}) {
  const { t } = useTranslation()
  const [failure, setFailure] = useState<ReturnType<typeof describeError>>()
  const [leaving, setLeaving] = useState(false)
  const form = useForm<z.infer<typeof passwordSchema>>({ resolver: zodResolver(passwordSchema) })
  const newPasswordValue = form.watch('newPassword') ?? ''

  return (
    <main className="auth-screen">
      <m.section
        className="card auth-card"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SPRING_GENTLE}
      >
        <div className="bt-auth-header">
          <div className="row between">
            <span className="bt-auth-brand">
              <BaitiEmblem size={28} />
              <span className="eyebrow">{t('brand')}</span>
            </span>
            <LanguageSwitcher />
          </div>
          <h1>{t('firstUse')}</h1>
          <p className="muted">{t('firstUseHelp')}</p>
        </div>

        {failure && (
          <Callout tone="danger" role="alert">
            {t(failure.key, failure)}
          </Callout>
        )}

        <form
          noValidate
          onSubmit={form.handleSubmit(async ({ currentPassword, newPassword }) => {
            setFailure(undefined)
            try {
              await browserSession.replacePassword({ currentPassword, newPassword })
              onChanged()
            } catch (error) {
              setFailure(describeError(error, 'password'))
            }
          })}
        >
          <PasswordInput
            label={t('currentPassword')}
            error={form.formState.errors.currentPassword?.message}
            errorId="currentPassword-error"
            autoComplete="current-password"
            registration={form.register('currentPassword')}
          />
          <PasswordInput
            label={t('newPassword')}
            error={form.formState.errors.newPassword?.message}
            errorId="newPassword-error"
            autoComplete="new-password"
            registration={form.register('newPassword')}
          />
          <PasswordRulesChecklist value={newPasswordValue} />
          <PasswordInput
            label={t('confirmPassword')}
            error={form.formState.errors.confirmPassword?.message}
            errorId="confirmPassword-error"
            autoComplete="new-password"
            registration={form.register('confirmPassword')}
          />
          <div className="bt-auth-actions">
            <button disabled={form.formState.isSubmitting || leaving}>
              {t(form.formState.isSubmitting ? 'saving' : 'replacePassword')}
            </button>
            <button
              className="secondary"
              type="button"
              disabled={form.formState.isSubmitting || leaving}
              onClick={async () => {
                setLeaving(true)
                try {
                  await browserSession.signOut()
                } catch {
                  onLogoutUnconfirmed()
                }
              }}
            >
              {t('logout')}
            </button>
          </div>
        </form>
      </m.section>
    </main>
  )
}
