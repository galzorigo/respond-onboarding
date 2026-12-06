import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  BubbleChatIcon,
  Calendar03Icon,
  CreditCardIcon,
  CustomerSupportIcon,
  InstagramIcon,
  WhatsappIcon,
} from '@hugeicons/core-free-icons'
import { OptionCard, OptionGroup } from '../components'

const meta = {
  title: 'Components/OptionCard',
  component: OptionCard,
  parameters: { layout: 'padded' },
  args: {
    name: 'channel',
    value: 'whatsapp',
    title: 'WhatsApp',
    description: 'Where most of your customers already chat',
    meta: 'About 5 min. Needs a Facebook login',
    icon: <HugeiconsIcon icon={WhatsappIcon} size={20} strokeWidth={2} />,
  },
  decorators: [
    (Story, ctx) => (
      <div style={{ maxWidth: ctx.parameters.wide ? 'var(--size-content-max)' : '22rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof OptionCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Checked: Story = { args: { checked: true } }

export const WithBadge: Story = { args: { badge: 'Best for bookings', checked: true } }

/** Something is connecting. The indicator spins and the card cannot change. */
export const Loading: Story = { args: { checked: true, status: 'loading' } }

/** Connected. Green border and check. */
export const Done: Story = { args: { checked: true, status: 'done' } }

export const Disabled: Story = { args: { disabled: true } }

/** No icon, no meta. Just a title and a line. */
export const Plain: Story = { args: { icon: undefined, meta: undefined } }

export const Checkbox: Story = { args: { type: 'checkbox', checked: true } }

/** Pick one, inside a group. Arrow keys move between cards. */
export const RadioGroup: Story = {
  render: () => <RadioGroupDemo />,
  parameters: { wide: true },
}

function RadioGroupDemo() {
  const [value, setValue] = useState('whatsapp')
  const options = [
    { value: 'whatsapp', title: 'WhatsApp', description: 'Where most customers chat', icon: WhatsappIcon, badge: 'Best for bookings' },
    { value: 'instagram', title: 'Instagram', description: 'Answer DMs from your profile', icon: InstagramIcon },
    { value: 'webchat', title: 'Website chat', description: 'Try it yourself first', icon: BubbleChatIcon, badge: 'Ready now' },
  ]
  return (
    <OptionGroup legend="Recommended for booking appointments" hint="You can add more channels later." columns={3}>
      {options.map((o) => (
        <OptionCard
          key={o.value}
          name="channel-demo"
          value={o.value}
          title={o.title}
          description={o.description}
          badge={o.badge}
          icon={<HugeiconsIcon icon={o.icon} size={20} strokeWidth={2} />}
          checked={value === o.value}
          onChange={setValue}
        />
      ))}
    </OptionGroup>
  )
}

/** A required group that was left empty. */
export const GroupWithError: Story = {
  parameters: { wide: true },
  render: () => (
    <OptionGroup legend="Who are your main customers?" error="Pick one to continue" columns={2}>
      <OptionCard name="customers-error" value="b2c" title="Consumers" description="People buying for themselves" />
      <OptionCard name="customers-error" value="b2b" title="Other businesses" description="Companies and their teams" />
    </OptionGroup>
  ),
}

/** Pick many, inside a group. */
export const CheckboxGroup: Story = {
  render: () => <CheckboxGroupDemo />,
  parameters: { wide: true },
}

function CheckboxGroupDemo() {
  const [values, setValues] = useState<string[]>(['booking'])
  const options = [
    { value: 'booking', title: 'Booking appointments', icon: Calendar03Icon },
    { value: 'payment', title: 'Taking payments', icon: CreditCardIcon },
    { value: 'support', title: 'Answering questions', icon: CustomerSupportIcon },
  ]
  return (
    <OptionGroup legend="Why do you chat with customers?" hint="Pick all that apply." columns={3}>
      {options.map((o) => (
        <OptionCard
          key={o.value}
          type="checkbox"
          name="reasons-demo"
          value={o.value}
          title={o.title}
          icon={<HugeiconsIcon icon={o.icon} size={20} strokeWidth={2} />}
          checked={values.includes(o.value)}
          onChange={(v, checked) => setValues((vs) => (checked ? [...vs, v] : vs.filter((x) => x !== v)))}
        />
      ))}
    </OptionGroup>
  )
}
