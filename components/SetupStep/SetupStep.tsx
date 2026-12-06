import { useId, type CSSProperties, type ReactNode } from 'react'
import './SetupStep.css'

export type SetupStepStatus = 'upcoming' | 'active' | 'complete' | 'skipped'

export interface SetupStepProps {
  /** Position in the list, starting at 1. Shown in the marker. */
  index: number
  title: string
  /** One line under the title while the step is not complete. */
  description?: string
  /** One line shown instead of the description once complete, for example "WhatsApp connected". */
  summary?: string
  status: SetupStepStatus
  /** Adds an "Optional" tag. */
  optional?: boolean
  /** Right aligned hint in the header, for example "About 5 min". */
  meta?: string
  /** Whether the body is open. Usually true only for the active step. */
  expanded?: boolean
  /** Called when the header is clicked. Leave out to make the header static. */
  onToggle?: () => void
  /** Hides the connector line below the marker. Set on the last step. */
  last?: boolean
  /** The body. Actions, choices, explanations. */
  children?: ReactNode
}

export function SetupStep({
  index,
  title,
  description,
  summary,
  status,
  optional = false,
  meta,
  expanded = false,
  onToggle,
  last = false,
  children,
}: SetupStepProps) {
  const bodyId = useId()
  const isComplete = status === 'complete'
  const subtitle = isComplete ? summary ?? description : status === 'skipped' ? 'Skipped for now' : description

  const header = (
    <>
      <span className="rio-step__marker" aria-hidden>
        <span className="rio-step__number">{index}</span>
        <svg className="rio-step__check" viewBox="0 0 16 16">
          <path d="M3.5 8.5l3 3 6-7" pathLength={1} />
        </svg>
      </span>
      <span className="rio-step__text">
        <span className="rio-step__title">
          {title}
          {optional && <span className="rio-step__tag">Optional</span>}
        </span>
        {subtitle && <span className="rio-step__subtitle">{subtitle}</span>}
      </span>
      {meta && !isComplete && <span className="rio-step__meta">{meta}</span>}
      <span className="visually-hidden">
        {isComplete ? ', done' : status === 'active' ? ', current step' : status === 'skipped' ? ', skipped' : ''}
      </span>
    </>
  )

  return (
    <li
      className={[
        'rio-step',
        `rio-step--${status}`,
        expanded && 'rio-step--expanded',
        last && 'rio-step--last',
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ '--rio-step-index': index - 1 } as CSSProperties}
      aria-current={status === 'active' ? 'step' : undefined}
    >
      {onToggle ? (
        <button
          type="button"
          className="rio-step__header"
          aria-expanded={expanded}
          aria-controls={bodyId}
          onClick={onToggle}
        >
          {header}
        </button>
      ) : (
        <div className="rio-step__header">{header}</div>
      )}

      <div className="rio-step__body" id={bodyId} inert={!expanded || undefined}>
        <div className="rio-step__body-inner">
          <div className="rio-step__content">{children}</div>
        </div>
      </div>
    </li>
  )
}

/** Wraps steps in an ordered list. */
export function SetupStepList({ children, label }: { children: ReactNode; label: string }) {
  return (
    <ol className="rio-step-list" aria-label={label}>
      {children}
    </ol>
  )
}
