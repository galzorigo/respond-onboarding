import type { Meta, StoryObj } from '@storybook/react-vite'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight01Icon, Add01Icon } from '@hugeicons/core-free-icons'
import { Button } from '../components'

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Connect channel', variant: 'primary', size: 'md' },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}

export const Secondary: Story = { args: { variant: 'secondary', children: 'Back' } }

export const Subtle: Story = { args: { variant: 'subtle', size: 'sm', children: 'Set up an AI agent' } }

export const Ghost: Story = { args: { variant: 'ghost', children: 'Skip for now' } }

export const Small: Story = { args: { size: 'sm' } }

export const WithIcons: Story = {
  args: {
    children: 'Next',
    iconEnd: <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2} />,
  },
}

export const IconStart: Story = {
  args: {
    variant: 'secondary',
    children: 'Invite teammate',
    iconStart: <HugeiconsIcon icon={Add01Icon} size={16} strokeWidth={2} />,
  },
}

export const Loading: Story = { args: { loading: true } }

export const Disabled: Story = { args: { disabled: true } }
