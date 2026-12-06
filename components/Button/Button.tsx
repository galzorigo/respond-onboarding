import type { ButtonHTMLAttributes, ReactNode } from 'react'
import './Button.css'

export type ButtonVariant = 'primary' | 'secondary' | 'subtle' | 'ghost'
export type ButtonSize = 'sm' | 'md'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual weight. Use one `primary` per view, for the main action. `subtle` is a grey fill for grouped secondary links. */
  variant?: ButtonVariant
  /** `md` for page actions, `sm` inside cards, rows and banners. */
  size?: ButtonSize
  /** Icon before the label. Pass a 16px icon element. */
  iconStart?: ReactNode
  /** Icon after the label, for example a chevron for "Next". */
  iconEnd?: ReactNode
  /** Shows a spinner, disables the button and keeps its width. */
  loading?: boolean
  /** Stretches to the width of its container. */
  fullWidth?: boolean
  children: ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  iconStart,
  iconEnd,
  loading = false,
  fullWidth = false,
  disabled,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = [
    'rio-button',
    `rio-button--${variant}`,
    `rio-button--${size}`,
    fullWidth && 'rio-button--full',
    loading && 'rio-button--loading',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <span className="rio-button__spinner" aria-hidden />}
      <span className="rio-button__content">
        {iconStart && <span className="rio-button__icon">{iconStart}</span>}
        <span>{children}</span>
        {iconEnd && <span className="rio-button__icon">{iconEnd}</span>}
      </span>
    </button>
  )
}
