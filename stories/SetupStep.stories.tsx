import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, SetupStep, SetupStepList, type SetupStepStatus } from '../components'

const meta = {
  title: 'Components/SetupStep',
  component: SetupStep,
  parameters: { layout: 'padded' },
  args: {
    index: 1,
    title: 'Connect a channel',
    description: 'Choose where customers will message you',
    summary: 'WhatsApp connected',
    meta: 'About 5 min',
    status: 'active',
    expanded: true,
    last: true,
    children: (
      <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
        <Button>Continue with Facebook</Button>
        <Button variant="ghost">See all channels</Button>
      </div>
    ),
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 'var(--size-content-max)' }}>
        <SetupStepList label="Setup steps">
          <Story />
        </SetupStepList>
      </div>
    ),
  ],
} satisfies Meta<typeof SetupStep>

export default meta
type Story = StoryObj<typeof meta>

/** The current step, open, with its actions. */
export const Active: Story = {}

/** The current step, closed by the person. */
export const ActiveCollapsed: Story = { args: { expanded: false, onToggle: () => {} } }

/** Not reached yet. Muted, static header. */
export const Upcoming: Story = { args: { status: 'upcoming', expanded: false, index: 2 } }

/** Done. Green marker with a drawn check, summary in place of the description. */
export const Complete: Story = { args: { status: 'complete', expanded: false } }

/** Skipped by the person. Can be picked up later. */
export const Skipped: Story = {
  args: { status: 'skipped', expanded: false, optional: true, index: 3, title: 'Invite your team' },
}

/** An optional step shows a tag next to the title. */
export const Optional: Story = { args: { optional: true, index: 3, title: 'Invite your team', meta: undefined } }

/** Three steps working together. Click through to see the transitions. */
export const Flow: Story = {
  render: () => <FlowDemo />,
}

function FlowDemo() {
  const [current, setCurrent] = useState(0)
  const steps = ['Connect a channel', 'Reply to your first message', 'Invite your team']
  const statusOf = (i: number): SetupStepStatus => (i < current ? 'complete' : i === current ? 'active' : 'upcoming')

  return (
    <>
      {steps.map((title, i) => (
        <SetupStep
          key={title}
          index={i + 1}
          title={title}
          description="A short line about this step"
          summary="Done"
          status={statusOf(i)}
          expanded={i === current}
          last={i === steps.length - 1}
        >
          <Button onClick={() => setCurrent((c) => (c + 1) % (steps.length + 1))}>
            {i === steps.length - 1 ? 'Finish' : 'Complete step'}
          </Button>
        </SetupStep>
      ))}
      {current === steps.length && (
        <Button variant="secondary" onClick={() => setCurrent(0)}>
          Start again
        </Button>
      )}
    </>
  )
}
