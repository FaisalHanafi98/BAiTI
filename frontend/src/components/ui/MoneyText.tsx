import { forwardRef, type InputHTMLAttributes } from 'react'
import { formatMoney } from '../../finance/money'

type MoneyTextProps = {
  value?: string | number | null
  currency?: string
  className?: string
}

/** Renders monetary amounts with tabular numerals and BigInt string formatting. */
export function MoneyText({ value, currency = 'RM', className }: MoneyTextProps) {
  return (
    <span className={className ? `money ${className}` : 'money'}>
      {formatMoney(value, currency)}
    </span>
  )
}

/** Decimal-string text input avoiding `<input type="number">` float/locale hazards. */
export const MoneyInput = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function MoneyInput({ className, ...props }, ref) {
    return (
      <input
        ref={ref}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        className={className ? `money ${className}` : 'money'}
        {...props}
      />
    )
  },
)
