import { useRef, useState, type ReactNode } from 'react'
import { ProgressRing } from '../ProgressRing'
import './NavRail.css'

export interface NavRailItem {
  id: string
  /** Shown in the tooltip and read by screen readers. */
  label: string
  /** A 20px Hugeicon. */
  icon: ReactNode
  /** `highlight` uses the purple accent. Reserve it for Setup. */
  tone?: 'default' | 'highlight'
  /** Shows a small progress ring on the item once value is above 0, for example setup steps done. */
  progress?: { value: number; max: number }
  /** Shows a small dot, for example unread notifications. */
  dot?: boolean
}

export interface NavRailProps {
  /** The workspace the person is in. The initial fills the logo tile. */
  workspace: { name: string }
  /** Main sections, top to bottom. */
  items: NavRailItem[]
  /** Utility items pinned to the bottom, for example Search, Help, Settings. */
  footerItems?: NavRailItem[]
  /** The signed in person. Their initial fills the avatar. */
  user?: { name: string }
  activeId: string
  onSelect?: (id: string) => void
}

export function NavRail({ workspace, items, footerItems = [], user, activeId, onSelect }: NavRailProps) {
  // Tooltips wait before the first one opens, then open instantly while
  // the pointer moves along the rail.
  const lastClosed = useRef(0)
  const [instant, setInstant] = useState(false)

  const tooltipHandlers = {
    onPointerEnter: () => setInstant(Date.now() - lastClosed.current < 500),
    onPointerLeave: () => {
      lastClosed.current = Date.now()
    },
  }

  const renderItem = (item: NavRailItem) => {
    const active = item.id === activeId
    return (
      <li key={item.id} className="rio-rail__slot">
        <button
          type="button"
          className={[
            'rio-rail__item',
            active && 'rio-rail__item--active',
            item.tone === 'highlight' && 'rio-rail__item--highlight',
          ]
            .filter(Boolean)
            .join(' ')}
          aria-label={item.label}
          aria-current={active ? 'page' : undefined}
          onClick={() => onSelect?.(item.id)}
          data-instant={instant || undefined}
          {...tooltipHandlers}
        >
          <span className="rio-rail__icon">{item.icon}</span>
          {item.progress && item.progress.value > 0 && (
            <span className="rio-rail__progress">
              <ProgressRing
                size="sm"
                value={item.progress.value}
                max={item.progress.max}
                label={`${item.label} progress`}
              />
            </span>
          )}
          {item.dot && <span className="rio-rail__dot" aria-hidden />}
          <span className="rio-rail__tooltip" aria-hidden>
            {item.label}
          </span>
        </button>
      </li>
    )
  }

  return (
    <nav className="rio-rail" aria-label="Main">
      <button
        type="button"
        className="rio-rail__workspace"
        aria-label={`Workspace ${workspace.name}. Switch workspace`}
        data-instant={instant || undefined}
        {...tooltipHandlers}
      >
        {initial(workspace.name)}
        <span className="rio-rail__tooltip" aria-hidden>
          {workspace.name}
        </span>
      </button>

      <ul className="rio-rail__list rio-rail__list--main">{items.map(renderItem)}</ul>

      {(footerItems.length > 0 || user) && (
        <ul className="rio-rail__list rio-rail__list--footer">
          {footerItems.map(renderItem)}
          {user && (
            <li className="rio-rail__slot">
              <button
                type="button"
                className="rio-rail__item rio-rail__item--avatar"
                aria-label={`Account, ${user.name}`}
                data-instant={instant || undefined}
                {...tooltipHandlers}
              >
                <span className="rio-rail__avatar">{initial(user.name)}</span>
                <span className="rio-rail__tooltip" aria-hidden>
                  {user.name}
                </span>
              </button>
            </li>
          )}
        </ul>
      )}
    </nav>
  )
}

function initial(name: string) {
  return name.trim().charAt(0).toUpperCase()
}
