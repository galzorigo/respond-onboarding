import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextField, type TextFieldProps } from '../components'

const meta = {
  title: 'Components/TextField',
  component: TextField,
  parameters: { layout: 'padded' },
  args: {
    label: 'Business name',
    hint: 'This becomes your workspace name. You can change it later.',
    placeholder: 'Lotus Yoga Studio',
    value: '',
    onChange: () => {},
  },
  // Controlled, so typing works in every story
  render: (args) => <Controlled {...args} />,
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '28rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TextField>

export default meta
type Story = StoryObj<typeof meta>

function Controlled(props: TextFieldProps) {
  const [value, setValue] = useState(props.value)
  return <TextField {...props} value={value} onChange={setValue} />
}

export const Default: Story = {}

export const Filled: Story = { args: { value: 'Lotus Yoga Studio' } }

/** Error replaces the hint on the same line, so nothing below moves. */
export const Error: Story = { args: { error: 'Add your business name.' } }

export const Optional: Story = {
  args: { label: 'What else do you chat about?', optional: true, hint: undefined, placeholder: undefined },
}

export const Disabled: Story = { args: { value: 'Lotus Yoga Studio', disabled: true } }

/** No hint. The message line still holds its space. */
export const NoHint: Story = { args: { hint: undefined } }
