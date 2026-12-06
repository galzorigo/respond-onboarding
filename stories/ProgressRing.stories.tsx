import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, ProgressRing } from '../components'

const meta = {
  title: 'Components/ProgressRing',
  component: ProgressRing,
  args: { value: 1, max: 3, size: 'md', label: 'Setup progress' },
} satisfies Meta<typeof ProgressRing>

export default meta
type Story = StoryObj<typeof meta>

/** Nothing done yet. The fill is hidden so no stray dot shows. */
export const Empty: Story = { args: { value: 0 } }

export const InProgress: Story = {}

/** All done. Turns green. */
export const Complete: Story = { args: { value: 3 } }

/** 16px, for next to an icon or inside the nav rail. No count. */
export const Small: Story = { args: { size: 'sm' } }

/** Click to see the fill animate. */
export const Animated: Story = {
  render: () => <AnimatedDemo />,
}

function AnimatedDemo() {
  const [value, setValue] = useState(0)
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
      <ProgressRing value={value} max={3} label="Setup progress" />
      <ProgressRing value={value} max={3} size="sm" label="Setup progress" />
      <Button variant="secondary" size="sm" onClick={() => setValue((v) => (v + 1) % 4)}>
        {value === 3 ? 'Reset' : 'Complete a step'}
      </Button>
    </div>
  )
}
