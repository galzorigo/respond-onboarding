import type React from 'react'
import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { HugeiconsIcon } from '@hugeicons/react'
import { WhatsappIcon } from '@hugeicons/core-free-icons'
import { ChatPreview, type ChatMessage } from '../components'

const ask: ChatMessage = {
  id: 'ask',
  from: 'customer',
  text: 'Hi! Do you have any beginner classes this week? I’d love to try one.',
  time: 'Just now',
}
const reply: ChatMessage = {
  id: 'reply',
  from: 'agent',
  text: 'Yes! Our free trial class is on Thursday at 6:00pm. Want me to book you in?',
  time: 'Delivered',
}
const thanks: ChatMessage = { id: 'thanks', from: 'customer', text: 'Perfect, please book me in. Thank you!', time: 'Just now' }

const meta = {
  title: 'Components/ChatPreview',
  component: ChatPreview,
  parameters: { layout: 'padded' },
  args: {
    contact: { name: 'Maya' },
    channel: { label: 'WhatsApp', icon: <HugeiconsIcon icon={WhatsappIcon} size={14} strokeWidth={2} /> },
    tag: 'Test',
    messages: [ask],
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '40rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ChatPreview>

export default meta
type Story = StoryObj<typeof meta>

/** Read only. No reply box. */
export const ReadOnly: Story = {}

/** Waiting for a reply, with a suggestion. Try it, the customer answers. */
export const Interactive: Story = {
  render: (args) => <InteractiveDemo {...args} />,
}

function InteractiveDemo(args: React.ComponentProps<typeof ChatPreview>) {
  const [messages, setMessages] = useState<ChatMessage[]>([ask])
  const [typing, setTyping] = useState(false)
  return (
    <ChatPreview
      {...args}
      messages={messages}
      typing={typing}
      suggestions={[reply.text]}
      onSend={(text) => {
        setMessages((m) => [...m, { ...reply, id: `r${m.length}`, text }])
        setTimeout(() => setTyping(true), 600)
        setTimeout(() => {
          setTyping(false)
          setMessages((m) => [...m, { ...thanks, id: `t${m.length}` }])
        }, 1900)
      }}
    />
  )
}

/** The customer is typing. */
export const Typing: Story = { args: { messages: [ask, reply], typing: true } }

/** A finished exchange. Suggestions hide once you have replied. */
export const Replied: Story = { args: { messages: [ask, reply, thanks], onSend: () => {}, suggestions: [reply.text] } }

/** No channel or tag in the header. */
export const Minimal: Story = { args: { channel: undefined, tag: undefined } }
