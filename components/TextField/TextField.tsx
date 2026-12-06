import { useId, type InputHTMLAttributes, type Ref } from 'react'
import './TextField.css'

export interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'size'> {
  /** Always visible above the input. Never rely on the placeholder alone. */
  label: string
  value: string
  onChange: (value: string) => void
  /** One line of help under the input. Replaced by the error when there is one. */
  hint?: string
  /** What to fix, for example "Add your business name." Marks the field invalid. */
  error?: string
  /** Adds an Optional tag. Fields are required by default, so mark the exceptions. */
  optional?: boolean
  /** Lets a screen move focus here, for example to the first field with an error. */
  ref?: Ref<HTMLInputElement>
}

export function TextField({
  label,
  value,
  onChange,
  hint,
  error,
  optional = false,
  disabled,
  id,
  className,
  ref,
  ...rest
}: TextFieldProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const messageId = `${inputId}-message`
  const message = error ?? hint

  return (
    <div
      className={['rio-field', error && 'rio-field--error', disabled && 'rio-field--disabled', className]
        .filter(Boolean)
        .join(' ')}
    >
      <label className="rio-field__label" htmlFor={inputId}>
        {label}
        {optional && <span className="rio-field__tag">Optional</span>}
      </label>
      <input
        ref={ref}
        id={inputId}
        className="rio-field__input"
        value={value}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        onChange={(e) => onChange(e.target.value)}
        {...rest}
      />
      {/* The line is always there, so an error never pushes the page down */}
      <p id={messageId} className="rio-field__message" role={error ? 'alert' : undefined}>
        {message}
      </p>
    </div>
  )
}
