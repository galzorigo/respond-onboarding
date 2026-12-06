import type { Meta, StoryObj } from '@storybook/react-vite'
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import {
  BookOpen01Icon,
  ChartLineData01Icon,
  DashboardSquare02Icon,
  HelpCircleIcon,
  InboxIcon,
  Notification03Icon,
  Radar01Icon,
  Search01Icon,
  Settings01Icon,
  UserCircleIcon,
  WorkflowSquare03Icon,
} from '@hugeicons/core-free-icons'
import { NavRail, type NavRailItem } from '../components'

const icon = (svg: IconSvgElement) => <HugeiconsIcon icon={svg} size={20} strokeWidth={2} />

const items: NavRailItem[] = [
  { id: 'setup', label: 'Setup', icon: icon(BookOpen01Icon), tone: 'highlight' },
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

const meta = {
  title: 'Components/NavRail',
  component: NavRail,
  parameters: { layout: 'fullscreen' },
  args: {
    workspace: { name: 'Lotus Yoga Studio' },
    items,
    footerItems,
    user: { name: 'Gal' },
    activeId: 'setup',
  },
  decorators: [
    (Story) => (
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof NavRail>

export default meta
type Story = StoryObj<typeof meta>

/** Setup is active. The highlight tone uses the purple accent. */
export const SetupActive: Story = {}

/** A regular section is active. Grey background, dark icon. */
export const InboxActive: Story = { args: { activeId: 'inbox' } }

/** Setup shows a small ring once a step is done, so people can find their way back. */
export const WithSetupProgress: Story = {
  args: {
    activeId: 'inbox',
    items: items.map((i) => (i.id === 'setup' ? { ...i, progress: { value: 1, max: 3 } } : i)),
  },
}

/** A dot for something new, for example unread notifications. */
export const WithDot: Story = {
  args: {
    activeId: 'inbox',
    footerItems: footerItems.map((i) => (i.id === 'notifications' ? { ...i, dot: true } : i)),
  },
}

/** Without footer items or a user. */
export const Minimal: Story = { args: { footerItems: [], user: undefined } }

/** Below 640px the rail turns into a bottom bar of the main sections. */
export const Mobile: Story = {
  globals: { viewport: { value: 'mobile2', isRotated: false } },
}
