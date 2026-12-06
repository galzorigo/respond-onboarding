import type { Meta, StoryObj } from '@storybook/react-vite'
import { App as Flow } from '../screens/improved-step/App'
import { SignUpBusiness } from '../screens/improved-step/SignUpBusiness'
import { GettingStarted } from '../screens/improved-step/GettingStarted'
import { App as SignUpCustomers } from '../screens/second-screen/App'

// Full screens, so the components can be seen together and at phone width.
const meta = {
  title: 'Screens',
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const mobile = { viewport: { value: 'mobile2', isRotated: false } }

/** The whole prototype, from sign up to the first reply. */
export const FullFlow: Story = { render: () => <Flow /> }

export const SignUpStep1: Story = { name: 'Sign up step 1', render: () => <SignUpBusiness onContinue={() => {}} /> }

/** Built by an AI tool from the docs. See docs/prompt.md. */
export const SignUpStep2: Story = { name: 'Sign up step 2 (Task 3)', render: () => <SignUpCustomers /> }

/** The Task 2 fix, with the Lotus Yoga Studio answers. */
export const GettingStartedDesktop: Story = { name: 'Getting started', render: () => <GettingStarted /> }

export const GettingStartedMobile: Story = { name: 'Getting started, mobile', render: () => <GettingStarted />, globals: mobile }

export const SignUpStep1Mobile: Story = {
  name: 'Sign up step 1, mobile',
  render: () => <SignUpBusiness onContinue={() => {}} />,
  globals: mobile,
}
