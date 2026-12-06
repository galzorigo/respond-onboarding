import { useRef, useState } from 'react'
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import {
  ArrowRight01Icon,
  CodeIcon,
  CrownIcon,
  Hotel01Icon,
  ManagerIcon,
  MoreHorizontalCircle01Icon,
  Mortarboard01Icon,
  RealEstate01Icon,
  Scissor01Icon,
  ShoppingBag01Icon,
  StethoscopeIcon,
  UserGroupIcon,
  YogaMatIcon,
} from '@hugeicons/core-free-icons'
import { Button, OptionCard, OptionGroup, TextField } from '../../components'
import '../shared/signup.css'

// Sign up step 1 of 2. Replaces the old step 1 and step 3. Website, phone
// and "How did you hear about us" are gone from sign up (see README).

export interface BusinessAnswers {
  name: string
  industry: string
  industryOther: string
  size: string
  role: string
}

const icon = (svg: IconSvgElement) => <HugeiconsIcon icon={svg} size={20} strokeWidth={2} />

export const INDUSTRIES = [
  { value: 'fitness', title: 'Fitness and wellness', icon: YogaMatIcon },
  { value: 'beauty', title: 'Beauty and salons', icon: Scissor01Icon },
  { value: 'health', title: 'Healthcare and clinics', icon: StethoscopeIcon },
  { value: 'education', title: 'Education and classes', icon: Mortarboard01Icon },
  { value: 'retail', title: 'Shops and online stores', icon: ShoppingBag01Icon },
  { value: 'hospitality', title: 'Hotels, food and travel', icon: Hotel01Icon },
  { value: 'realestate', title: 'Real estate', icon: RealEstate01Icon },
  { value: 'other', title: 'Something else', icon: MoreHorizontalCircle01Icon },
]

const SIZES = [
  { value: '1-10', title: '1 to 10' },
  { value: '11-50', title: '11 to 50' },
  { value: '51-200', title: '51 to 200' },
  { value: '201-1000', title: '201 to 1,000' },
  { value: '1000+', title: 'More than 1,000' },
]

const ROLES = [
  { value: 'owner', title: 'Owner or founder', icon: CrownIcon },
  { value: 'manager', title: 'Manager', icon: ManagerIcon },
  { value: 'member', title: 'Team member', icon: UserGroupIcon },
  { value: 'developer', title: 'Developer', icon: CodeIcon },
]

const ERRORS = {
  name: 'Add your business name.',
  industry: 'Pick the closest one.',
  size: 'Pick a team size.',
  role: 'Pick your role.',
}

type Field = keyof typeof ERRORS

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export interface SignUpBusinessProps {
  initial?: BusinessAnswers
  onContinue: (answers: BusinessAnswers) => void
}

export function SignUpBusiness({ initial, onContinue }: SignUpBusinessProps) {
  const [answers, setAnswers] = useState<BusinessAnswers>(
    initial ?? { name: '', industry: '', industryOther: '', size: '', role: '' },
  )
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [saving, setSaving] = useState(false)

  const nameRef = useRef<HTMLInputElement>(null)
  const groupRefs = {
    industry: useRef<HTMLDivElement>(null),
    size: useRef<HTMLDivElement>(null),
    role: useRef<HTMLDivElement>(null),
  }

  const set = (field: keyof BusinessAnswers, value: string) => {
    setAnswers((a) => ({ ...a, [field]: value }))
    if (field in ERRORS) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  async function next() {
    const missing: Partial<Record<Field, string>> = {}
    if (!answers.name.trim()) missing.name = ERRORS.name
    if (!answers.industry) missing.industry = ERRORS.industry
    if (!answers.size) missing.size = ERRORS.size
    if (!answers.role) missing.role = ERRORS.role
    setErrors(missing)

    const first = (['name', 'industry', 'size', 'role'] as Field[]).find((f) => missing[f])
    if (first) {
      if (first === 'name') nameRef.current?.focus()
      else groupRefs[first].current?.querySelector('input')?.focus()
      return
    }

    setSaving(true)
    await wait(700)
    setSaving(false)
    onContinue({ ...answers, name: answers.name.trim() })
  }

  return (
    <main className="signup">
      <header className="signup__header">
        <p className="signup__step">Step 1 of 2</p>
        <h1 className="signup__title">Tell us about your business</h1>
        <p className="signup__lede">We use this to name your workspace and suggest how to set it up.</p>
      </header>

      <form
        className="signup__questions"
        noValidate
        onSubmit={(e) => {
          e.preventDefault()
          next()
        }}
      >
        <TextField
          ref={nameRef}
          label="Business name"
          hint="This becomes your workspace name. You can change it later."
          placeholder="Lotus Yoga Studio"
          autoComplete="organization"
          value={answers.name}
          onChange={(v) => set('name', v)}
          error={errors.name}
        />

        <div ref={groupRefs.industry}>
          <OptionGroup legend="What kind of business is it?" hint="Pick the closest one" columns={2} error={errors.industry}>
            {INDUSTRIES.map((o) => (
              <OptionCard
                key={o.value}
                name="industry"
                value={o.value}
                title={o.title}
                icon={icon(o.icon)}
                checked={answers.industry === o.value}
                onChange={(v) => set('industry', v)}
              />
            ))}
          </OptionGroup>
          {answers.industry === 'other' && (
            <div className="signup__follow-up">
              <TextField
                label="What kind of business?"
                value={answers.industryOther}
                onChange={(v) => set('industryOther', v)}
                optional
                autoFocus
              />
            </div>
          )}
        </div>

        <div ref={groupRefs.size}>
          <OptionGroup legend="How many people work there?" columns={3} columnsMobile={2} error={errors.size}>
            {SIZES.map((o) => (
              <OptionCard
                key={o.value}
                name="size"
                value={o.value}
                title={o.title}
                checked={answers.size === o.value}
                onChange={(v) => set('size', v)}
              />
            ))}
          </OptionGroup>
        </div>

        <div ref={groupRefs.role}>
          <OptionGroup legend="What’s your role?" columns={2} error={errors.role}>
            {ROLES.map((o) => (
              <OptionCard
                key={o.value}
                name="role"
                value={o.value}
                title={o.title}
                icon={icon(o.icon)}
                checked={answers.role === o.value}
                onChange={(v) => set('role', v)}
              />
            ))}
          </OptionGroup>
        </div>

        <div className="signup__actions signup__actions--end">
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
