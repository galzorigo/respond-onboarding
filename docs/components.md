# Components

How to build a screen with this component set without asking anyone.
Written for designers, engineers and AI coding tools.

Every component is live in Storybook with each of its states (link in the
README). Start there to see what exists.

| Component | Use it for |
| --- | --- |
| [Button](#button) | Actions |
| [ChatPreview](#chatpreview) | A small conversation with a reply box |
| [NavRail](#navrail) | The app's main navigation |
| [SetupStep](#setupstep) and SetupStepList | Ordered steps toward a goal |
| [OptionCard](#optioncard) and OptionGroup | Choosing one or many options, shown as cards |
| [ProgressRing](#progressring) | How much of a fixed set is done |
| [TextField](#textfield) | Typing a short answer |

---

## General rules

1. **Only use existing components.** Import them from `components/index.ts`.
   Never rebuild a button, card, checkbox or step inside a screen. If a screen
   needs something that does not exist, stop and ask, or add a component (see
   [Adding a component](#adding-a-component)).
2. **Only use semantic tokens** from `tokens/tokens.css`. Never raw hex, rgb
   or px values, and never primitives like `--gray-500` or `--blue-500`.
3. **Screen CSS is for layout and text only.** Flex, grid, gaps, widths,
   padding, and type styles for headings and paragraphs, all with tokens.
   Borders, backgrounds, shadows and interactive states belong to components.
4. **Copy style.** Sentence case. No colons, semicolons, hyphens or dashes in
   UI text. Use short sentences with full stops or commas. Use digits for
   counts and times ("14 channels", "About 5 min"), but words in
   instructions ("Pick one", "Pick at least one reason"). Clock times keep
   their colon.
5. **Never disable the main action to signal a missing answer.** Let people
   press it, then show what is missing. See [Validating a form](#validating-a-form).
6. **Check before you finish.** `npm run check:tokens` and `npm run build`
   must pass.

### Which token to use

| Need | Token |
| --- | --- |
| Page background | `--color-bg-app` |
| Card, panel | `--color-bg-surface` |
| Quiet section background | `--color-bg-subtle` |
| Body text | `--color-text` |
| Headings | `--color-text-strong` |
| Secondary text, hints, eyebrows | `--color-text-muted` |
| Dividers | `--color-border` |
| Gap between related items | `--space-2` or `--space-3` |
| Gap between groups inside a section | `--space-5` or `--space-6` |
| Gap between page sections | `--space-8` to `--space-12` |
| Page padding, desktop | `--space-16` top, `--space-6` sides |
| Page padding, phone | `--space-8` top, `--space-2` sides |
| Readable content width | `--size-content-max` |

### Text styles for screens

There is no Text component. Screens style headings and paragraphs with these
token combinations, so every screen reads the same.

| Role | Tokens |
| --- | --- |
| Eyebrow above a title | `--text-sm`, `--weight-medium`, `--color-text-muted` |
| Page title | `--text-2xl` (`--text-xl` on phones), `--weight-semibold`, `--leading-tight`, `--tracking-tight`, `--color-text-strong` |
| Lede under the title | `--text-md`, `--color-text-muted`, `max-width: 52ch` |
| Body paragraph | `--text-md`, `--color-text` |
| Small print | `--text-sm`, `--color-text-muted` |

### Page layout

Screens that are part of the app put `NavRail` on the left and the page next
to it. Sign up screens have no NavRail and centre the page.

```css
.app { display: flex; min-height: 100vh; }
.page {
  flex: 1;
  min-width: 0;
  max-width: var(--size-content-max);
  margin: 0 auto;
  padding: var(--space-16) var(--space-6) var(--space-10);
}
@media (max-width: 640px) {
  /* Leave room for the NavRail bottom bar on app screens */
  .page { padding: var(--space-8) var(--space-2) calc(var(--size-bottom-bar) + var(--space-8)); }
}
```

Sign up screens have no NavRail. Centre the page and end it with a Back and
Continue row.

```css
/* Already written in screens/shared/signup.css. Import it, don't copy it. */
.signup {
  max-width: var(--size-content-max);
  margin: 0 auto;
  padding: var(--space-16) var(--space-6) var(--space-10);
}
.signup__actions { display: flex; justify-content: space-between; gap: var(--space-2); }
@media (max-width: 640px) {
  .signup { padding: var(--space-8) var(--space-2); }
  /* Back stays compact, Continue fills the row */
  .signup__actions { display: grid; grid-template-columns: auto 1fr; }
}
```

Sign up screens import `screens/shared/signup.css` and use its classes:
`signup`, `signup__header`, `signup__step`, `signup__title`, `signup__lede`,
`signup__questions`, `signup__follow-up` (a text box under an option) and
`signup__actions` (add `signup__actions--end` when there is no Back).

### Showing which step someone is on

ProgressRing counts what is **done**. For "you are on step 2 of 3" in a sign
up flow, use the eyebrow text style with the words "Step 2 of 3". Do not put
a ProgressRing next to it, because a partly filled small ring reads as a
loading spinner.

### Validating a form

1. Keep Continue enabled.
2. On press, set `error` on every unanswered `OptionGroup` and `TextField`
   at once.
3. Move focus to the first problem, top to bottom. TextField takes a `ref`.
   OptionGroup takes no ref, so wrap it in a `div` with a ref and call
   `ref.current.querySelector('input').focus()`.
4. Clear a group's error as soon as it gets an answer.
5. Error copy says what to do, ending with a full stop. "Pick one to
   continue." not "This field is required".

### Icons

Hugeicons, from `@hugeicons/react` and `@hugeicons/core-free-icons`.
Always `strokeWidth={2}`. 16px in NavRail and Button, 20px in OptionCard.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { WhatsappIcon } from '@hugeicons/core-free-icons'

<HugeiconsIcon icon={WhatsappIcon} size={20} strokeWidth={2} />
```

### Motion

Components already animate. Screens should not add their own animation.
All motion uses the tokens `--ease-out`, `--ease-in-out` and the
`--duration-*` scale, and respects reduced motion through `--press-scale`,
`--enter-scale` and `--enter-shift`.

---

## Button

**Use it for** actions such as submitting, moving to the next step, or
starting a flow.
**Don't use it for** navigating between top level sections (use NavRail) or
choosing between options (use OptionCard).

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'subtle' \| 'ghost'` | `'primary'` | One `primary` per view. `secondary` for Back. `subtle` (grey fill) for a row of optional links. `ghost` for skip and later |
| `size` | `'sm' \| 'md'` | `'md'` | `sm` inside cards, rows and footers |
| `iconStart` | `ReactNode` | | 16px Hugeicon |
| `iconEnd` | `ReactNode` | | For example `ArrowRight01Icon` on Continue |
| `loading` | `boolean` | `false` | Spinner, keeps width and colour, blocks clicks |
| `fullWidth` | `boolean` | `false` | Fills its container, useful on phones |
| `disabled` | `boolean` | `false` | Only for actions that truly cannot happen. Not for missing answers |
| `type` | `'button' \| 'submit'` | `'button'` | |

**States:** default, hover, pressed (scales to 0.97), focus ring, loading,
disabled.

```tsx
<Button onClick={next} iconEnd={<HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2} />}>
  Continue
</Button>
<Button variant="secondary">Back</Button>
<Button variant="ghost" size="sm">Skip for now</Button>
<Button loading>Saving</Button>
```

---

## ChatPreview

**Use it for** showing a short conversation inside another screen, such as
the test message in setup, and letting someone reply to it.
**Don't use it for** the real Inbox. It has no threads, attachments or
history, and it shows at most about 6 messages before it scrolls.

| Prop | Type | Notes |
| --- | --- | --- |
| `contact` | `{ name: string }` | The initial fills the avatar |
| `channel` | `{ label: string; icon?: ReactNode }` | Shown under the name. 14px Hugeicon |
| `tag` | `string` | Small pill in the header, for example "Test" |
| `messages` | `ChatMessage[]` | `{ id, from: 'customer' \| 'agent', text, time? }` |
| `typing` | `boolean` | Shows the typing dots on the customer's side |
| `suggestions` | `string[]` | One tap replies that fill the reply box. Hidden after the first reply |
| `onSend` | `(text) => void` | Shows the reply box. Leave out for a read only preview |
| `placeholder` | `string` | For the reply box |

**States:** read only, waiting for a reply with suggestions, typing, replied.
Messages fade and rise in from their own side. The send button turns blue
once there is text.

```tsx
<ChatPreview
  contact={{ name: 'Maya' }}
  channel={{ label: 'WhatsApp', icon: <HugeiconsIcon icon={WhatsappIcon} size={14} strokeWidth={2} /> }}
  tag="Test"
  messages={messages}
  typing={typing}
  suggestions={['Yes! Our free trial class is on Thursday at 6:00pm.']}
  onSend={(text) => setMessages((m) => [...m, { id: crypto.randomUUID(), from: 'agent', text }])}
/>
```

---

## NavRail

**Use it for** the main navigation on every app screen. One per page, on the
left. Below 640px it becomes a bottom bar automatically.
**Don't use it for** sign up screens, or for tabs inside a page.

| Prop | Type | Notes |
| --- | --- | --- |
| `workspace` | `{ name: string }` | Initial fills the logo tile. Tooltip shows the full name |
| `items` | `NavRailItem[]` | Main sections, top to bottom |
| `footerItems` | `NavRailItem[]` | Search, Help, Notifications, Settings. Hidden on phones |
| `user` | `{ name: string }` | Avatar at the bottom |
| `activeId` | `string` | The `id` of the current section |
| `onSelect` | `(id) => void` | |

`NavRailItem` is `{ id, label, icon, tone?, progress?, dot? }`.
`tone: 'highlight'` uses the purple accent, reserved for Setup.
`progress: { value, max }` shows a small ring once `value` is above 0.
`dot` shows a red dot for something new.

**States:** default, hover (with a tooltip after 400ms, then instant along
the rail), pressed, active, active highlight, with progress, with dot, phone
bottom bar.

```tsx
<NavRail
  workspace={{ name: 'Lotus Yoga Studio' }}
  user={{ name: 'Gal' }}
  activeId="inbox"
  items={[
    { id: 'setup', label: 'Setup', icon: <HugeiconsIcon icon={BookOpen01Icon} size={20} strokeWidth={2} />, tone: 'highlight' },
    { id: 'inbox', label: 'Inbox', icon: <HugeiconsIcon icon={InboxIcon} size={20} strokeWidth={2} /> },
  ]}
/>
```

---

## SetupStep

**Use it for** a short ordered list of tasks toward one goal, where one step
is current. Wrap steps in `SetupStepList`.
**Don't use it for** general accordions, FAQs, or lists where order does not
matter.

| Prop | Type | Notes |
| --- | --- | --- |
| `index` | `number` | Starts at 1 |
| `title` | `string` | Verb first, for example "Connect a channel" |
| `description` | `string` | One line under the title |
| `summary` | `string` | Replaces the description when complete, for example "WhatsApp connected" |
| `status` | `'upcoming' \| 'active' \| 'complete' \| 'skipped'` | Only one step should be `active` |
| `optional` | `boolean` | Adds an Optional tag |
| `meta` | `string` | Right aligned time hint, for example "About 5 min". Hidden on phones |
| `expanded` | `boolean` | Opens the body. Usually only the active step |
| `onToggle` | `() => void` | Makes the header a button. Leave out for static headers |
| `last` | `boolean` | Set on the last step to hide the connector line |
| `children` | `ReactNode` | The body. Text, OptionGroups, Buttons |

`SetupStepList` takes `label` (read by screen readers) and the steps.

**States:** upcoming, active open, active closed, complete (green marker with
a drawn check), skipped, optional.

```tsx
<SetupStepList label="Setup steps">
  <SetupStep index={1} title="Connect a channel" description="Choose where customers will message you"
    status="active" expanded meta="About 5 min">
    <Button onClick={connect}>Continue with Facebook</Button>
  </SetupStep>
  <SetupStep index={2} title="Reply to your first message" status="upcoming" last />
</SetupStepList>
```

---

## OptionCard

**Use it for** choosing between a handful of options, as cards. Pick one
(`type="radio"`) or pick many (`type="checkbox"`). Add a `description` when
the title alone is not clear, leave it out when it is. Always put cards
inside an `OptionGroup`.
**Don't use it for** long lists of more than about 8 options (use a select),
or for on and off settings (use a switch).

| Prop | Type | Notes |
| --- | --- | --- |
| `type` | `'radio' \| 'checkbox'` | Default `'radio'` |
| `name` | `string` | Same for every card in a group |
| `value` | `string` | |
| `title` | `string` | |
| `description` | `string` | One short line |
| `icon` | `ReactNode` | 20px Hugeicon or logo |
| `badge` | `string` | Short highlight, for example "Recommended". At most one per group |
| `meta` | `string` | Small print, for example "About 5 min. Needs a Facebook login" |
| `checked` | `boolean` | Controlled |
| `disabled` | `boolean` | |
| `status` | `'idle' \| 'loading' \| 'done'` | For options that connect something |
| `onChange` | `(value, checked) => void` | For radios, `checked` is always true |

### OptionGroup

| Prop | Type | Notes |
| --- | --- | --- |
| `legend` | `string` | The question. Required, read by screen readers |
| `hideLegend` | `boolean` | Keep it for screen readers only, when a heading already asks the question |
| `hint` | `string` | One line of help, for example "Pick all that apply" |
| `columns` | `1 \| 2 \| 3` | From tablet up. Default 2 |
| `columnsMobile` | `1 \| 2` | Columns on phones. Default 1. Use 2 only for short titles without icons, like team sizes |
| `error` | `string` | Shows a red message and marks unanswered cards. Set it when the person tries to continue without answering |

**States:** default, hover, pressed, checked, with badge, loading, done,
disabled, checkbox, group error.

```tsx
const [customer, setCustomer] = useState<string>()
const [error, setError] = useState<string>()

<OptionGroup legend="Who are your main customers?" columns={2} error={error}>
  <OptionCard name="customers" value="b2c" title="Consumers"
    description="People buying for themselves" checked={customer === 'b2c'}
    onChange={(v) => { setCustomer(v); setError(undefined) }} />
  <OptionCard name="customers" value="b2b" title="Other businesses"
    description="Companies and their teams" checked={customer === 'b2b'}
    onChange={(v) => { setCustomer(v); setError(undefined) }} />
</OptionGroup>
```

For checkboxes keep an array:

```tsx
onChange={(v, checked) => setReasons((r) => (checked ? [...r, v] : r.filter((x) => x !== v)))}
```

---

## ProgressRing

**Use it for** showing how much of a small fixed set is done, such as setup
steps or sign up steps.
**Don't use it for** loading (use Button's `loading`) or percentages of
something continuous like storage.

| Prop | Type | Notes |
| --- | --- | --- |
| `value` | `number` | How many are done |
| `max` | `number` | How many in total |
| `size` | `'sm' \| 'md'` | `md` is 40px with the count inside. `sm` is 16px with no count |
| `label` | `string` | Required. Read by screen readers, for example "Sign up progress" |

**States:** empty, in progress, complete (green). The fill animates when
`value` changes.

```tsx
<ProgressRing value={2} max={3} label="Sign up progress" />
```

---

## TextField

**Use it for** short typed answers such as a business name, a website, or
the text box that opens under a "Something else" option.
**Don't use it for** choosing from known options (use OptionCard), or long
text.

| Prop | Type | Notes |
| --- | --- | --- |
| `label` | `string` | Required and always visible. Never rely on a placeholder |
| `value` | `string` | Controlled |
| `onChange` | `(value) => void` | Gets the string, not the event |
| `hint` | `string` | One line under the input |
| `error` | `string` | Replaces the hint on the same line, so nothing moves. Marks the input invalid |
| `optional` | `boolean` | Adds an Optional tag. Fields are required unless marked |
| `ref` | `Ref<HTMLInputElement>` | To move focus to it on a failed submit |
| everything else | input attributes | `placeholder`, `autoComplete`, `type`, `autoFocus` and so on |

**States:** default, hover, focus, filled, error, optional, disabled.

```tsx
const nameRef = useRef<HTMLInputElement>(null)

<TextField
  ref={nameRef}
  label="Business name"
  hint="This becomes your workspace name. You can change it later."
  autoComplete="organization"
  value={name}
  onChange={setName}
  error={nameError}
/>
```

For a follow up under an option, wrap it in `signup__follow-up` and add
`autoFocus` so the cursor lands in it.

---

## Not built yet

These do not exist. Do not improvise them inside a screen. Ask first.

| Missing | Needed for | Until then |
| --- | --- | --- |
| Select | Lists longer than about 8 options | Use OptionGroup with 2 columns up to about 8 options |
| Toast | Confirmations after an action | Use the component's own done state, for example SetupStep `summary` |

---

## Adding a component

1. Check Storybook first. Most needs are a variant of something that exists.
2. Create `components/Name/Name.tsx`, `Name.css` and `index.ts`.
3. Prefix CSS classes with `rio-name` so they never clash.
4. Use semantic tokens only. Add a token to `tokens/tokens.css` if one is
   missing, never a raw value.
5. Export it from `components/index.ts`.
6. Add `stories/Name.stories.tsx` with one story per state.
7. Add its section to this file, with when not to use it.
