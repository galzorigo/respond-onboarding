import { useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { Button, OptionCard, OptionGroup, TextField } from '../../components'
import '../shared/signup.css'

// Sign up step 2 of 2. Who the customers are and why they chat with them.
// First built by an AI tool from docs/components.md (see docs/prompt.md),
// then wired into the prototype flow.

export interface CustomerAnswers {
  customer: string
  reasons: string[]
  reasonOther: string
}

const CUSTOMERS = [
  { value: 'b2c', title: 'Consumers', description: 'People buying for themselves' },
  { value: 'b2b', title: 'Other businesses', description: 'Companies and their teams' },
  { value: 'both', title: 'Both', description: 'A mix of people and companies' },
  { value: 'agency', title: 'I set up respond.io for my clients', description: 'You run it for other businesses' },
]

const REASONS = [
  { value: 'appointments', title: 'Booking appointments' },
  { value: 'trials', title: 'Booking trial classes' },
  { value: 'payments', title: 'Taking payments' },
  { value: 'checkout', title: 'Helping with online checkout' },
  { value: 'quotes', title: 'Sending quotes' },
  { value: 'questions', title: 'Answering questions' },
  { value: 'broadcasts', title: 'Sending broadcasts' },
  { value: 'other', title: 'Something else' },
]

const CUSTOMER_ERROR = 'Pick who your main customers are.'
const REASON_ERROR = 'Pick at least one reason.'

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export interface AppProps {
  /** Answers to start from, for example when coming back from the next screen. */
  initial?: CustomerAnswers
  onBack?: () => void
  onContinue?: (answers: CustomerAnswers) => void
}

export function App({ initial, onBack, onContinue }: AppProps = {}) {
  const [customer, setCustomer] = useState<string | undefined>(initial?.customer || undefined)
  const [reasons, setReasons] = useState<string[]>(initial?.reasons ?? [])
  const [reasonOther, setReasonOther] = useState(initial?.reasonOther ?? '')
  const [customerError, setCustomerError] = useState<string>()
  const [reasonError, setReasonError] = useState<string>()
  const [saving, setSaving] = useState(false)

  const customerRef = useRef<HTMLDivElement>(null)
  const reasonRef = useRef<HTMLDivElement>(null)

  async function next() {
    const missingCustomer = !customer
    const missingReason = reasons.length === 0
    setCustomerError(missingCustomer ? CUSTOMER_ERROR : undefined)
    setReasonError(missingReason ? REASON_ERROR : undefined)

    if (missingCustomer || missingReason) {
      // Move focus to the first unanswered question so it is in view on phones too.
      const first = missingCustomer ? customerRef.current : reasonRef.current
      first?.querySelector('input')?.focus()
      return
    }

    setSaving(true)
    await wait(700)
    setSaving(false)
    onContinue?.({ customer: customer!, reasons, reasonOther })
  }

  return (
    <main className="signup">
      <header className="signup__header">
        <p className="signup__step">Step 2 of 2</p>
        <h1 className="signup__title">Tell us about your customers</h1>
        <p className="signup__lede">We use your answers to suggest the right channels and setup steps for your business.</p>
      </header>

      <form
        className="signup__questions"
        noValidate
        onSubmit={(e) => {
          e.preventDefault()
          next()
        }}
      >
        <div ref={customerRef}>
          <OptionGroup legend="Who are your main customers?" hint="Pick one" columns={2} error={customerError}>
            {CUSTOMERS.map((o) => (
              <OptionCard
                key={o.value}
                name="customers"
                value={o.value}
                title={o.title}
                description={o.description}
                checked={customer === o.value}
                onChange={(v) => {
                  setCustomer(v)
                  setCustomerError(undefined)
                }}
              />
            ))}
          </OptionGroup>
        </div>

        <div ref={reasonRef}>
          <OptionGroup
            legend="Why do you chat with customers?"
            hint="Pick all that apply"
            columns={2}
            columnsMobile={2}
            error={reasonError}
          >
            {REASONS.map((o) => (
              <OptionCard
                key={o.value}
                type="checkbox"
                name="reasons"
                value={o.value}
                title={o.title}
                checked={reasons.includes(o.value)}
                onChange={(v, checked) => {
                  setReasons((r) => (checked ? [...r, v] : r.filter((x) => x !== v)))
                  if (checked) setReasonError(undefined)
                }}
              />
            ))}
          </OptionGroup>
          {reasons.includes('other') && (
            <div className="signup__follow-up">
              <TextField
                label="What else do you chat about?"
                value={reasonOther}
                onChange={setReasonOther}
                optional
                autoFocus
              />
            </div>
          )}
        </div>

        <div className="signup__actions">
          <Button
            variant="secondary"
            onClick={onBack}
            iconStart={<HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={2} />}
          >
            Back
          </Button>
          <Button
            type="submit"
            loading={saving}
            iconEnd={<HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2} />}
          >
            Continue
          </Button>
        </div>
      </form>
    </main>
  )
}
