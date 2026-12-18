import type { ReactNode } from 'react'

export type FormFieldInputProps = {
  id: string
  'aria-invalid'?: boolean
  'aria-describedby'?: string
}

type FormFieldProps = {
  id: string
  label: string
  hint?: string
  error?: string
  children: (ctx: { inputProps: FormFieldInputProps }) => ReactNode
}

/**
 * Unified accessible form field wrapper tying label, hint, and error text
 * via `aria-invalid` and `aria-describedby`.
 */
export function FormField({ id, label, hint, error, children }: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className="bt-field">
      <label htmlFor={id} className="bt-field-label">
        {label}
      </label>
      {children({
        inputProps: {
          id,
          'aria-invalid': error ? true : undefined,
          'aria-describedby': describedBy,
        },
      })}
      {hint && (
        <span className="bt-field-hint" id={hintId}>
          {hint}
        </span>
      )}
      {error && (
        <span className="error" id={errorId} role="alert">
          {error}
        </span>
      )}
    </div>
  )
}
