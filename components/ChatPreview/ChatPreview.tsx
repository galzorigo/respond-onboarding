import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import './ChatPreview.css'

export interface ChatMessage {
  id: string
  /** `customer` sits on the left, `agent` (you) on the right. */
  from: 'customer' | 'agent'
  text: string
  /** Shown under the bubble, for example "Now". */
  time?: string
}

export interface ChatPreviewProps {
  /** Who you are talking to. */
  contact: { name: string }
  /** Where the conversation happens, for example "WhatsApp". Shown next to the name. */
  channel?: { label: string; icon?: ReactNode }
  /** Short tag in the header, for example "Test". */
  tag?: string
  messages: ChatMessage[]
  /** Shows the "is typing" dots on the customer's side. */
  typing?: boolean
  /** One tap replies that fill the reply box. Hidden once you have replied. */
  suggestions?: string[]
  /** Called with the text when the person sends. Leave out for a read only preview. */
  onSend?: (text: string) => void
  /** Placeholder in the reply box. */
  placeholder?: string
}

export function ChatPreview({
  contact,
  channel,
  tag,
  messages,
  typing = false,
  suggestions = [],
  onSend,
  placeholder = 'Write a reply',
}: ChatPreviewProps) {
  const [draft, setDraft] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const logRef = useRef<HTMLDivElement>(null)
  const inputId = useId()
  const hasReplied = messages.some((m) => m.from === 'agent')

  // Keep the newest message in view
  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [messages.length, typing])

  const send = () => {
    const text = draft.trim()
    if (!text) {
      inputRef.current?.focus()
      return
    }
    onSend?.(text)
    setDraft('')
  }

  return (
    <section className="rio-chat" aria-label={`Conversation with ${contact.name}`}>
      <header className="rio-chat__header">
        <span className="rio-chat__avatar" aria-hidden>
          {contact.name.trim().charAt(0).toUpperCase()}
        </span>
        <span className="rio-chat__who">
          <span className="rio-chat__name">{contact.name}</span>
          {channel && (
            <span className="rio-chat__channel">
              {channel.icon && <span className="rio-chat__channel-icon">{channel.icon}</span>}
              {channel.label}
            </span>
          )}
        </span>
        {tag && <span className="rio-chat__tag">{tag}</span>}
      </header>

      <div className="rio-chat__log" ref={logRef} role="log" aria-live="polite" aria-label="Messages">
        {messages.map((m) => (
          <div key={m.id} className={`rio-chat__row rio-chat__row--${m.from}`}>
            <p className="rio-chat__bubble">
              <span className="visually-hidden">{m.from === 'agent' ? 'You said' : `${contact.name} said`} </span>
              {m.text}
            </p>
            {m.time && <span className="rio-chat__time">{m.time}</span>}
          </div>
        ))}
        {typing && (
          <div className="rio-chat__row rio-chat__row--customer">
            <p className="rio-chat__bubble rio-chat__typing" aria-label={`${contact.name} is typing`}>
              <span />
              <span />
              <span />
            </p>
          </div>
        )}
      </div>

      {onSend && (
        <div className="rio-chat__footer">
          {!hasReplied && suggestions.length > 0 && (
            <div className="rio-chat__suggestions" aria-label="Suggested replies">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="rio-chat__suggestion"
                  onClick={() => {
                    setDraft(s)
                    inputRef.current?.focus()
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            className="rio-chat__composer"
            onSubmit={(e) => {
              e.preventDefault()
              send()
            }}
          >
            <label htmlFor={inputId} className="visually-hidden">
              Reply to {contact.name}
            </label>
            <input
              ref={inputRef}
              id={inputId}
              className="rio-chat__input"
              value={draft}
              placeholder={placeholder}
              autoComplete="off"
              onChange={(e) => setDraft(e.target.value)}
            />
            <button type="submit" className="rio-chat__send" aria-label="Send" data-ready={draft.trim() ? '' : undefined}>
              <svg viewBox="0 0 16 16" aria-hidden>
                <path d="M8 13V3.5M3.5 8 8 3.5 12.5 8" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </section>
  )
}
