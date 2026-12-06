import './ProgressRing.css'

export type ProgressRingSize = 'sm' | 'md'

export interface ProgressRingProps {
  /** How many are done. */
  value: number
  /** How many there are in total. */
  max: number
  /** `sm` (16px) sits next to an icon or label. `md` (40px) shows the count inside. */
  size?: ProgressRingSize
  /** Read by screen readers, for example "Setup progress". */
  label: string
  className?: string
}

export function ProgressRing({ value, max, size = 'md', label, className }: ProgressRingProps) {
  const clamped = Math.min(Math.max(value, 0), max)
  const percent = max === 0 ? 0 : (clamped / max) * 100
  const complete = max > 0 && clamped === max

  return (
    <span
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={clamped}
      aria-valuetext={`${clamped} of ${max}`}
      className={[
        'rio-ring',
        `rio-ring--${size}`,
        clamped === 0 && 'rio-ring--empty',
        complete && 'rio-ring--complete',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <svg viewBox="0 0 36 36" aria-hidden>
        <circle className="rio-ring__track" cx="18" cy="18" r="15" pathLength={100} />
        <circle
          className="rio-ring__fill"
          cx="18"
          cy="18"
          r="15"
          pathLength={100}
          strokeDasharray="100 100"
          strokeDashoffset={100 - percent}
        />
      </svg>
      {size === 'md' && (
        <span className="rio-ring__count" aria-hidden>
          {clamped}/{max}
        </span>
      )}
    </span>
  )
}
