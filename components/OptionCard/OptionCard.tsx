import { useId, type ReactNode } from 'react'
import './OptionCard.css'

export type OptionCardStatus = 'idle' | 'loading' | 'done'

export interface OptionCardProps {
  /** `radio` for pick one, `checkbox` for pick many. */
  type?: 'radio' | 'checkbox'
  /** Shared by every card in the same group. */
  name: string
  value: string
  title: string
  description?: string
  /** A 20px icon or logo shown on the left. */
  icon?: ReactNode
  /** Short highlight shown next to the title, for example "Recommended". */
  badge?: string
  /** Small print under the description, for example "About 5 min". */
  meta?: string
  checked?: boolean
  disabled?: boolean
  /** `loading` shows a spinner while something connects, `done` a green check. */
  status?: OptionCardStatus
  onChange?: (value: string, checked: boolean) => void
}

export function OptionCard({
  type = 'radio',
  name,
  value,
  title,
  description,
  icon,
  badge,
  meta,
  checked = false,
  disabled = false,
  status = 'idle',
  onChange,
}: OptionCardProps) {
  const descId = useId()

  return (
    <label
      className={[
        'rio-option',
        checked && 'rio-option--checked',
        !description && !meta && 'rio-option--plain',
        disabled && 'rio-option--disabled',
        status !== 'idle' && `rio-option--${status}`,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <input
        className="rio-option__input"
        type={type}
        name={name}
        value={value}
        checked={checked}
        disabled={disabled || status === 'loading'}
        aria-describedby={description || meta ? descId : undefined}
        onChange={(e) => onChange?.(value, e.target.checked)}
      />

      {icon && <span className="rio-option__icon">{icon}</span>}

      <span className="rio-option__text">
        <span className="rio-option__title-row">
          <span className="rio-option__title">{title}</span>
          {badge && <span className="rio-option__badge">{badge}</span>}
        </span>
        {(description || meta) && (
          <span id={descId} className="rio-option__desc">
            {description}
            {meta && <span className="rio-option__meta">{meta}</span>}
          </span>
        )}
      </span>

      <span className={`rio-option__indicator rio-option__indicator--${type}`} aria-hidden>
        <svg className="rio-option__tick" viewBox="0 0 16 16">
          <path d="M4 8.5l2.5 2.5L12 5.5" />
        </svg>
        <span className="rio-option__spinner" />
      </span>
    </label>
  )
}

export interface OptionGroupProps {
  /** The question, read out by screen readers and shown above the cards. */
  legend: string
  /** Hide the legend visually but keep it for screen readers. */
  hideLegend?: boolean
  /** Short help under the legend. */
  hint?: string
  /** 2 or 3 from tablet up. */
  columns?: 1 | 2 | 3
  /** Columns on phones. Use 2 only for short titles without icons, like team sizes. Default 1. */
  columnsMobile?: 1 | 2
  /** Shows a message under the legend and marks the group invalid, for example "Pick at least one". */
  error?: string
  children: ReactNode
}

/** Groups OptionCards under one question and lays them out in a grid. */
export function OptionGroup({
  legend,
  hideLegend = false,
  hint,
  columns = 2,
  columnsMobile = 1,
  error,
  children,
}: OptionGroupProps) {
  const hintId = useId()
  const errorId = useId()
  const describedBy = [error && errorId, hint && hintId].filter(Boolean).join(' ') || undefined

  return (
    <fieldset
      className={['rio-option-group', error && 'rio-option-group--error'].filter(Boolean).join(' ')}
      aria-describedby={describedBy}
      aria-invalid={error ? true : undefined}
    >
      <legend className={hideLegend ? 'visually-hidden' : 'rio-option-group__legend'}>{legend}</legend>
      {hint && (
        <p id={hintId} className="rio-option-group__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="rio-option-group__error" role="alert">
          {error}
        </p>
      )}
      <div
        className={[
          'rio-option-group__grid',
          `rio-option-group__grid--${columns}`,
          columnsMobile === 2 && 'rio-option-group__grid--mobile-2',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {children}
      </div>
    </fieldset>
  )
}
