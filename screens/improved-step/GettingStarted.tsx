import { useState } from 'react'
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import {
  ArrowRight01Icon,
  BookOpen01Icon,
  BubbleChatIcon,
  ChartLineData01Icon,
  DashboardSquare02Icon,
  Facebook01Icon,
  HelpCircleIcon,
  InboxIcon,
  InstagramIcon,
  Mail01Icon,
  MessengerIcon,
  Notification03Icon,
  PlayCircleIcon,
  Radar01Icon,
  Robot01Icon,
  Search01Icon,
  Settings01Icon,
  SmartPhone01Icon,
  Target02Icon,
  TelegramIcon,
  TiktokIcon,
  UserAdd01Icon,
  UserCircleIcon,
  ViberIcon,
  WhatsappIcon,
  WorkflowSquare03Icon,
} from '@hugeicons/core-free-icons'
import {
  Button,
  ChatPreview,
  type ChatMessage,
  NavRail,
  OptionCard,
  OptionGroup,
  ProgressRing,
  SetupStep,
  SetupStepList,
  type NavRailItem,
  type OptionCardStatus,
  type SetupStepStatus,
} from '../../components'
import type { CustomerAnswers } from '../second-screen/App'
import type { BusinessAnswers } from './SignUpBusiness'
import './GettingStarted.css'

const USER = 'Gal'

const icon = (svg: IconSvgElement, size = 20) => <HugeiconsIcon icon={svg} size={size} strokeWidth={2} />

type ChannelId = 'whatsapp' | 'instagram' | 'messenger' | 'webchat' | 'telegram' | 'viber' | 'tiktok' | 'email' | 'sms'

interface Channel {
  id: ChannelId
  title: string
  description: string
  meta: string
  icon: IconSvgElement
  badge?: string
  /** Needs a Meta login. Everything else connects in place. */
  facebook?: boolean
}

const CHANNELS: Record<ChannelId, Channel> = {
  whatsapp: {
    id: 'whatsapp',
    title: 'WhatsApp',
    description: 'Where most of your customers already chat',
    meta: 'About 5 min. Needs a Facebook login',
    icon: WhatsappIcon,
    facebook: true,
  },
  instagram: {
    id: 'instagram',
    title: 'Instagram',
    description: 'Answer DMs from people who find you there',
    meta: 'About 3 min. Needs a Facebook login',
    icon: InstagramIcon,
    facebook: true,
  },
  messenger: {
    id: 'messenger',
    title: 'Messenger',
    description: 'Chat with visitors to your Facebook page',
    meta: 'About 3 min. Needs a Facebook login',
    icon: MessengerIcon,
    facebook: true,
  },
  webchat: {
    id: 'webchat',
    title: 'Website chat',
    description: 'Try replying yourself before you connect a real channel',
    meta: 'Ready instantly. No login needed',
    icon: BubbleChatIcon,
    badge: 'Ready now',
  },
  email: { id: 'email', title: 'Email', description: 'Bring your inbox into one place', meta: 'About 5 min', icon: Mail01Icon },
  telegram: { id: 'telegram', title: 'Telegram', description: 'Reply through a Telegram bot', meta: 'About 3 min', icon: TelegramIcon },
  viber: { id: 'viber', title: 'Viber', description: 'Reply through a Viber bot', meta: 'About 3 min', icon: ViberIcon },
  tiktok: { id: 'tiktok', title: 'TikTok', description: 'Answer TikTok business messages', meta: 'About 5 min', icon: TiktokIcon },
  sms: { id: 'sms', title: 'SMS', description: 'Text customers from a business number', meta: 'About 10 min', icon: SmartPhone01Icon },
}

// Used when this screen opens on its own (Storybook, ?start=setup).
export const DEFAULT_BUSINESS: BusinessAnswers = {
  name: 'Lotus Yoga Studio',
  industry: 'fitness',
  industryOther: '',
  size: '1-10',
  role: 'owner',
}

export const DEFAULT_CUSTOMERS: CustomerAnswers = {
  customer: 'b2c',
  reasons: ['appointments', 'trials', 'payments'],
  reasonOther: '',
}

const INDUSTRY_PEERS: Record<string, string> = {
  fitness: 'yoga and fitness studios',
  beauty: 'salons',
  health: 'clinics',
  education: 'schools and tutors',
  retail: 'shops',
  hospitality: 'hotels and restaurants',
  realestate: 'real estate agents',
}

const REASON_NOUNS: Record<string, string> = {
  appointments: 'bookings',
  trials: 'trial classes',
  payments: 'payments',
  checkout: 'online checkout',
  quotes: 'quotes',
  questions: 'customer questions',
  broadcasts: 'broadcasts',
}

/** Turns the sign up answers into a recommendation the person can see the reason for. */
function recommend(business: BusinessAnswers, customers: CustomerAnswers) {
  const booking = customers.reasons.some((r) => r === 'appointments' || r === 'trials')
  const b2b = customers.customer === 'b2b'
  const ids: ChannelId[] = b2b
    ? ['whatsapp', 'email', 'messenger', 'webchat']
    : ['whatsapp', 'instagram', 'messenger', 'webchat']

  const recommended = ids.map((id) =>
    id === 'whatsapp' ? { ...CHANNELS.whatsapp, badge: booking ? 'Best for bookings' : 'Most popular' } : CHANNELS[id],
  )
  const more = (Object.keys(CHANNELS) as ChannelId[]).filter((id) => !ids.includes(id)).map((id) => CHANNELS[id])

  const legend = booking
    ? 'Recommended for booking appointments'
    : customers.reasons.includes('payments')
      ? 'Recommended for taking payments'
      : b2b
        ? 'Recommended for selling to businesses'
        : 'Recommended for your customers'

  const peers = INDUSTRY_PEERS[business.industry] ?? 'businesses like yours'
  const hint = `Most ${peers} start with WhatsApp. You can add more channels later.`

  const nouns = customers.reasons.map((r) => REASON_NOUNS[r]).filter(Boolean).slice(0, 2)
  const because = nouns.length ? `your answers about ${nouns.join(' and ')}` : 'your answers'

  return { recommended, more, legend, hint, because }
}

// A test conversation that fits the business, so the first reply feels real.
const TEST_CHATS: Record<string, { ask: string; suggestion: string; thanks: string }> = {
  fitness: {
    ask: 'Hi! Do you have any beginner classes this week? I’d love to try one.',
    suggestion: 'Yes! Our free trial class is on Thursday at 6:00pm. Want me to book you in?',
    thanks: 'Perfect, please book me in. Thank you!',
  },
  beauty: {
    ask: 'Hi, do you have anything free on Saturday for a haircut?',
    suggestion: 'We do. Is 11:00am on Saturday good for you?',
    thanks: 'Great, see you then!',
  },
  health: {
    ask: 'Hello, can I book a checkup for next week?',
    suggestion: 'Of course. We have Tuesday at 9:30am or Wednesday at 2:00pm. Which works best?',
    thanks: 'Tuesday works, thanks!',
  },
  education: {
    ask: 'Hi! Are there still spots in the beginner course?',
    suggestion: 'Yes, there are a few left. Want me to save one for you?',
    thanks: 'Yes please, thank you!',
  },
  retail: {
    ask: 'Hi, is the linen shirt still available in medium?',
    suggestion: 'It is! Want me to send you a payment link?',
    thanks: 'Yes please, thanks!',
  },
  hospitality: {
    ask: 'Hi, do you have a table for two tonight?',
    suggestion: 'We do. Would 7:30pm work for you?',
    thanks: 'Perfect, thank you!',
  },
  realestate: {
    ask: 'Hi, is the 2 bedroom on Elm Street still available?',
    suggestion: 'It is. Would you like to view it this week?',
    thanks: 'Yes, Thursday if possible.',
  },
}

const DEFAULT_CHAT = {
  ask: 'Hi! I’d like to know more about what you offer.',
  suggestion: 'Happy to help. What are you looking for?',
  thanks: 'Thanks for the quick reply!',
}

export interface GettingStartedProps {
  business?: BusinessAnswers
  customers?: CustomerAnswers
}

type StepId = 'connect' | 'reply' | 'team'

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function GettingStarted({ business = DEFAULT_BUSINESS, customers = DEFAULT_CUSTOMERS }: GettingStartedProps) {
  const workspace = business.name
  const { recommended, more, legend, hint, because } = recommend(business, customers)

  const [status, setStatus] = useState<Record<StepId, SetupStepStatus>>({
    connect: 'active',
    reply: 'upcoming',
    team: 'upcoming',
  })
  const [collapsed, setCollapsed] = useState(false)
  const [channel, setChannel] = useState<ChannelId>('whatsapp')
  const [connectStatus, setConnectStatus] = useState<OptionCardStatus>('idle')
  const [connected, setConnected] = useState<Channel | null>(null)
  const [showAll, setShowAll] = useState(false)
  const [busy, setBusy] = useState<StepId | null>(null)
  const chat = TEST_CHATS[business.industry] ?? DEFAULT_CHAT
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'ask', from: 'customer', text: chat.ask, time: 'Just now' },
  ])
  const [typing, setTyping] = useState(false)

  const selected = CHANNELS[channel]
  const done = Object.values(status).filter((s) => s === 'complete').length
  // Skipped steps leave the total, so skipping the optional step still ends at full.
  const total = 3 - Object.values(status).filter((s) => s === 'skipped').length
  const finished = Object.values(status).every((s) => s === 'complete' || s === 'skipped')

  const advance = (from: StepId, to: StepId | null, result: SetupStepStatus = 'complete') => {
    setStatus((s) => ({ ...s, [from]: result, ...(to ? { [to]: 'active' } : {}) }))
    setCollapsed(false)
  }

  async function connect() {
    setBusy('connect')
    setConnectStatus('loading')
    // In the product a Meta popup opens here and returns to this page.
    await wait(selected.facebook ? 1400 : 700)
    setConnectStatus('done')
    setConnected(selected)
    await wait(700)
    setBusy(null)
    advance('connect', 'reply')
  }

  async function reply(text: string) {
    if (busy === 'reply' || messages.some((m) => m.from === 'agent')) return
    setBusy('reply')
    setMessages((m) => [...m, { id: 'reply', from: 'agent', text, time: 'Delivered' }])
    await wait(700)
    setTyping(true)
    await wait(1300)
    setTyping(false)
    setMessages((m) => [...m, { id: 'thanks', from: 'customer', text: chat.thanks, time: 'Just now' }])
    // Let the reply land before the step closes
    await wait(1400)
    setBusy(null)
    advance('reply', 'team')
  }

  async function invite() {
    setBusy('team')
    await navigator.clipboard?.writeText(`https://app.respond.io/invite/${workspace.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`).catch(() => {})
    await wait(500)
    setBusy(null)
    advance('team', null)
  }

  const isOpen = (id: StepId) => status[id] === 'active' && !collapsed
  const toggle = (id: StepId) => (status[id] === 'active' ? () => setCollapsed((c) => !c) : undefined)

  const navItems: NavRailItem[] = [
    { id: 'setup', label: 'Setup', icon: icon(BookOpen01Icon), tone: 'highlight', progress: finished ? undefined : { value: done, max: total } },
    { id: 'dashboard', label: 'Dashboard', icon: icon(DashboardSquare02Icon) },
    { id: 'inbox', label: 'Inbox', icon: icon(InboxIcon) },
    { id: 'contacts', label: 'Contacts', icon: icon(UserCircleIcon) },
    { id: 'workflows', label: 'Workflows', icon: icon(WorkflowSquare03Icon) },
    { id: 'broadcasts', label: 'Broadcasts', icon: icon(Radar01Icon) },
    { id: 'reports', label: 'Reports', icon: icon(ChartLineData01Icon) },
  ]

  const footerItems: NavRailItem[] = [
    { id: 'search', label: 'Search', icon: icon(Search01Icon) },
    { id: 'help', label: 'Help', icon: icon(HelpCircleIcon) },
    { id: 'notifications', label: 'Notifications', icon: icon(Notification03Icon) },
    { id: 'settings', label: 'Settings', icon: icon(Settings01Icon) },
  ]

  return (
    <div className="app">
      <NavRail
        workspace={{ name: workspace }}
        items={navItems}
        footerItems={footerItems}
        user={{ name: USER }}
        activeId="setup"
      />

      <main className="page">
        <header className="page__header">
          <div className="page__heading">
            <p className="page__eyebrow">{workspace}</p>
            <h1 className="page__title">
              {finished
                ? 'You’re ready to reply to customers'
                : status.reply === 'complete'
                  ? 'Nice, you sent your first reply'
                  : `Welcome, ${USER}. Let’s get you to your first reply`}
            </h1>
            <p className="page__lede">
              {finished
                ? 'New messages from your channels will land in the inbox.'
                : status.reply === 'complete'
                  ? 'One optional step left. Bring in your team now or later.'
                  : `Three steps, about 5 minutes. We picked them from ${because}.`}
            </p>
          </div>
          <ProgressRing value={done} max={total} label="Setup progress" />
        </header>

        <SetupStepList label="Setup steps">
          <SetupStep
            index={1}
            title="Connect a channel"
            description="Choose where customers will message you"
            summary={connected ? `${connected.title} connected` : undefined}
            meta="About 5 min"
            status={status.connect}
            expanded={isOpen('connect')}
            onToggle={toggle('connect')}
          >
            <div className="stack">
              <OptionGroup
                legend={legend}
                hint={hint}
              >
                {recommended.map((c) => (
                  <OptionCard
                    key={c.id}
                    name="channel"
                    value={c.id}
                    title={c.title}
                    description={c.description}
                    meta={c.meta}
                    badge={c.badge}
                    icon={icon(c.icon)}
                    checked={channel === c.id}
                    status={channel === c.id ? connectStatus : 'idle'}
                    disabled={busy === 'connect' && channel !== c.id}
                    onChange={(v) => setChannel(v as ChannelId)}
                  />
                ))}
              </OptionGroup>

              {showAll && (
                <OptionGroup legend="More channels" columns={2}>
                  {more.map((c) => (
                    <OptionCard
                      key={c.id}
                      name="channel"
                      value={c.id}
                      title={c.title}
                      description={c.description}
                      meta={c.meta}
                      icon={icon(c.icon)}
                      checked={channel === c.id}
                      status={channel === c.id ? connectStatus : 'idle'}
                      disabled={busy === 'connect' && channel !== c.id}
                      onChange={(v) => setChannel(v as ChannelId)}
                    />
                  ))}
                </OptionGroup>
              )}

              <div className="actions">
                <Button
                  onClick={connect}
                  loading={busy === 'connect'}
                  iconStart={selected.facebook ? icon(Facebook01Icon, 16) : undefined}
                >
                  {selected.facebook ? 'Continue with Facebook' : `Connect ${selected.title}`}
                </Button>
                {!showAll && (
                  <Button variant="ghost" onClick={() => setShowAll(true)} disabled={busy === 'connect'}>
                    See all channels
                  </Button>
                )}
              </div>
            </div>
          </SetupStep>

          <SetupStep
            index={2}
            title="Reply to your first message"
            description="See how replying works with a test message"
            summary="First reply sent"
            meta="1 min"
            status={status.reply}
            expanded={isOpen('reply')}
            onToggle={toggle('reply')}
          >
            <div className="stack">
              <p className="body">
                A test message just arrived on your{' '}
                {connected ? (connected.id === 'webchat' ? 'website chat' : connected.title) : 'channel'}. It comes from
                us, not a customer, so try replying without any pressure.
              </p>
              <ChatPreview
                contact={{ name: 'Maya' }}
                channel={connected ? { label: connected.title, icon: icon(connected.icon, 14) } : undefined}
                tag="Test"
                messages={messages}
                typing={typing}
                suggestions={[chat.suggestion]}
                onSend={reply}
                placeholder="Write a reply to Maya"
              />
              <div className="actions">
                <Button variant="ghost" onClick={() => advance('reply', 'team', 'skipped')} disabled={busy === 'reply'}>
                  Skip for now
                </Button>
              </div>
            </div>
          </SetupStep>

          <SetupStep
            index={3}
            title="Invite your team"
            description="So nobody misses a booking request"
            summary="Invite link copied"
            optional
            status={status.team}
            expanded={isOpen('team')}
            onToggle={toggle('team')}
            last
          >
            <div className="stack">
              <p className="body">
                Share one link with the people who answer customers. They join this workspace and see the same inbox.
              </p>
              <div className="actions">
                <Button onClick={invite} loading={busy === 'team'} iconStart={icon(UserAdd01Icon, 16)}>
                  Copy invite link
                </Button>
                <Button variant="ghost" onClick={() => advance('team', null, 'skipped')} disabled={busy === 'team'}>
                  Skip for now
                </Button>
              </div>
            </div>
          </SetupStep>
        </SetupStepList>

        {finished && (
          <div className="actions actions--finish">
            <Button iconEnd={icon(ArrowRight01Icon, 16)}>Go to inbox</Button>
          </div>
        )}

        <section className="later" aria-labelledby="later-title">
          <h2 id="later-title" className="later__title">
            When you’re ready
          </h2>
          <div className="later__links">
            <Button variant="subtle" size="sm" iconStart={icon(Robot01Icon, 16)}>
              Set up an AI agent
            </Button>
            <Button variant="subtle" size="sm" iconStart={icon(Target02Icon, 16)}>
              Customize lifecycle stages
            </Button>
            <Button variant="subtle" size="sm" iconStart={icon(PlayCircleIcon, 16)}>
              Watch a 2 minute tour
            </Button>
          </div>
        </section>

        <footer className="page__footer">
          <span>Your Growth trial ends on December 13.</span>
          <Button variant="ghost" size="sm">
            See plans
          </Button>
        </footer>
      </main>
    </div>
  )
}
