# respond.io onboarding redesign

Product Designer assessment for respond.io.

| | Link |
| --- | --- |
| Prototype, from sign up | https://galzorigo.github.io/respond-onboarding/screens/improved-step/ |
| Prototype, Getting started only | https://galzorigo.github.io/respond-onboarding/screens/improved-step/?start=setup |
| Storybook | https://galzorigo.github.io/respond-onboarding/storybook/ |
| Second screen (Task 3) | https://galzorigo.github.io/respond-onboarding/screens/second-screen/ |

**In short.** New users answer 3 screens of questions, land on a checklist
of 4 equal tasks, then have to leave for Settings in a new browser tab to
pick from more than a dozen channels with nothing recommended. My prototype
starts at sign up, cut to 2 screens, and carries the answers forward. The
business name becomes the workspace name. The industry and reasons pick
the recommended channels. Getting started becomes 3 ordered steps: connect
a channel in place, reply to a test customer right there, invite the team.
The navbar is redesigned with it, so people can always find their way back
to setup.

### At a glance

From the walkthrough of the live product (December 6, 2026) and the
prototype.

| | Today | Prototype |
| --- | --- | --- |
| Sign up screens | 3 | 2 |
| Sign up questions | 9, 7 of them required, including "How did you hear about us?" | 6, none for marketing |
| Interruptions on arrival | 4 (2 toasts, a welcome modal, an upgrade banner) | 0 |
| Where you connect a channel | Settings, in a new browser tab | Inside the setup step |
| Channels shown first | More than a dozen, none recommended | 4, picked from your answers |
| Way to reply before connecting a real channel | None | Website chat, ready instantly |
| Where the first reply happens | The Inbox, once a real customer writes | Inside setup, with a test customer |
| Workspace name | "My New Workspace", not the name you typed | The business name you typed |

### How I used AI

The brief says this team builds components that AI tools can use
correctly, so I treated that as part of the design.

- **Rules AI tools read automatically.** [`AGENTS.md`](AGENTS.md) and
  [`docs/components.md`](docs/components.md) tell Claude Code, Cursor or
  Codex which components exist, when not to use them and which tokens to
  use.
- **A check that catches drift.** `npm run check:tokens` fails on any raw
  colour, px or font value outside `tokens/`. It runs on every deploy.
- **A blind test of the docs.** A fresh AI agent that had seen none of my
  design work built the Task 3 screen from the docs alone. It passed first
  time. It also found 7 gaps in the docs, and each one became a new rule
  ([`docs/prompt.md`](docs/prompt.md)).
- **Design decisions stayed mine.** I set the direction, the nav rail comes
  from my Figma, and I picked spacing and colour values by eye in the
  browser. The AI wrote most of the code within those rules.

---

## Task 1 · Find the problem

On December 6, 2026 I signed up for a Growth trial and went through
onboarding as a new user, from the first question to the empty Inbox. I
played a small B2C business, "Lotus Yoga Studio", that books appointments
and trial classes. I stopped at the Facebook login, which needs real Meta
credentials.

I found 58 issues, from blockers to nitpicks, plus accessibility gaps. The
full list with evidence and a fix for each is in
[`docs/audit.md`](docs/audit.md). These are the three that matter most.

### Issue 1 · The way to a first reply breaks at "Connect channel"

- **Where.** Getting started, then the channel catalog, then the WhatsApp
  connect page.
- **What the user sees.** Four checklist items with equal weight and no
  order, each with a ticked circle although progress says 0 of 4. "Connect
  Channel" opens a **new browser tab** inside Workspace settings, with more
  than a dozen
  channels, nothing recommended, descriptions cut off mid word, two WhatsApp
  cards plus a third WhatsApp path on the next page, and jargon like "a
  number already connected to another partner".
- **What goes wrong.** The one step that leads to value is the hardest to
  finish and the easiest to put off. There is no way to try replying without
  connecting a real channel, so anyone without their Meta login to hand
  stops here.
- **Who is affected and why it matters.** Every new workspace, and most of
  all small B2C teams with no admin to set up Meta. For them, no channel
  means no messages, so the trial ends without them ever seeing the product
  work. For respond.io, connecting a channel is the first activation step,
  so losses here directly lower trial to paid conversion.
- **Evidence.** [Getting started](docs/evidence/10-getting-started.jpg),
  [catalog in a new tab](docs/evidence/11-channel-catalog-new-tab.jpg),
  [WhatsApp connect](docs/evidence/12-whatsapp-connect.jpg),
  [empty inbox](docs/evidence/13-inbox-popup-over-empty-state.jpg)

### Issue 2 · Sign up asks 9 questions, then ignores the answers

- **Where.** Sign up steps 1 to 3, then everything after.
- **What the user sees.** 9 questions, 7 of them required, including "How
  did you hear about us?". The Next button stays disabled with no hint about
  what is missing. Then the organization name they typed is replaced by "My
  New Workspace", and nothing they see is shaped by their answers. A yoga
  studio that said "booking appointments" gets generic sales stages (New
  Lead, Hot Lead) and an unfiltered list of more than a dozen channels.
- **What goes wrong.** People put in effort and get nothing back for it. The
  questions feel like data collection, not setup.
- **Who is affected and why it matters.** Every sign up. It costs time at
  the moment of highest intent, and it wastes data respond.io already has
  that could make setup shorter. Keyboard and screen reader users also
  cannot reach the radio buttons or checkboxes at all.
- **Evidence.** [Step 1](docs/evidence/01-step1-empty.jpg),
  [step 2](docs/evidence/05-step2-filled.jpg),
  [step 3](docs/evidence/07-step3-filled.jpg),
  ["My New Workspace"](docs/evidence/14-workspace-named-my-new-workspace.jpg)

### Issue 3 · Arriving means clearing a pile of interruptions

- **Where.** The first screen after sign up, and the first Inbox visit.
- **What the user sees.** Two toasts on top of each other (one reads "Your
  organization have activated trial subscription successfully."), a welcome
  modal that promotes six features but not connecting a channel, with an
  "Explore now" button that only closes it, a banner saying "Upgrade now to
  avoid service disruption!" in the first minute of a 7 day trial, and later
  a dark popup that repeats the Inbox empty state.
- **What goes wrong.** The first thing people do is close things. The urgent
  upgrade banner frames the product as a cost before it has delivered
  anything.
- **Who is affected and why it matters.** Every new user. It slows people
  down and undermines trust, but people can dismiss it, so it hurts less
  than issues 1 and 2.
- **Evidence.** [Toast](docs/evidence/08-trial-toast-grammar.jpg),
  [welcome modal](docs/evidence/09-welcome-modal-and-toasts.jpg),
  [Inbox popup](docs/evidence/13-inbox-popup-over-empty-state.jpg)

### Ranking

1. **The way to a first reply breaks.** It is the one place where people
   who want the product still fail to get any value from it.
2. **Answers are asked for and ignored.** It costs effort and trust on every
   sign up, but people get through it.
3. **The pile of interruptions.** Annoying and off brand, but each one closes
   in a click.

### What I chose to fix, and why

**Issue 1, using the answers from issue 2.** Connecting a channel is the
first activation step. Fixing it also fixes the waste in issue 2, because
the sign up answers become the recommendation. The prototype starts at sign
up so this is visible: change the business type or the reasons, and the
recommended channels and copy change with them. The fix removes most of
issue 3 too, since there is no modal or banner left to compete with the
steps.

### How I would measure it (PostHog)

**Events**

| Event | Properties |
| --- | --- |
| `workspace_created` | `industry`, `team_size`, `customer_type`, `reasons` |
| `setup_viewed` | `steps_done` |
| `channel_option_selected` | `channel`, `recommended`, `position` |
| `channel_connect_started` | `channel` |
| `channel_connect_succeeded` | `channel`, `seconds_since_start` |
| `channel_connect_failed` | `channel`, `reason` |
| `first_reply_sent` | `channel`, `is_test_message` |
| `setup_step_skipped` | `step` |

**Funnel**, within the first session: `workspace_created` →
`setup_viewed` → `channel_connect_started` → `channel_connect_succeeded` →
`first_reply_sent`.

**The number I expect to change.** The share of new workspaces that connect
a channel in their first session. Second, the median time from
`workspace_created` to `first_reply_sent`.

**Guardrails.**
- The share of website chat workspaces that connect a real channel within 7
  days. The instant path must not become a dead end.
- `channel_connect_failed` per channel.
- Trial to paid conversion at day 7 and day 14.

**The fix worked if**, in a 50/50 A/B test over two full weeks, the
first session connect rate is clearly higher with the new page (for example
a relative lift of 15% or more, statistically significant), first reply
comes sooner, and the guardrails hold. I don't know the current baseline, so
the first week of tracking sets it.

---

## Task 2 · Build the improvement

### Before and after

| Before | After |
| --- | --- |
| ![Before](docs/evidence/01-step1-empty.jpg) | ![After](docs/evidence/after-00-signup-step1.jpg) |
| ![Before](docs/evidence/10-getting-started.jpg) | ![After](docs/evidence/after-01-connect-step.jpg) |
| ![Before](docs/evidence/11-channel-catalog-new-tab.jpg) | ![After](docs/evidence/after-02-reply-step.jpg) |

On a phone the rail becomes a bottom bar
([screenshot](docs/evidence/after-03-mobile.png)).

**What changed and why**

| Before | After | Why |
| --- | --- | --- |
| Sign up in 3 screens, 9 questions, 7 required | 2 screens, 6 questions. Website, phone and "How did you hear about us" leave sign up | Less effort before any value |
| Next disabled with no reason | Continue always works, and shows what is missing next to the question | People know what to fix |
| Inputs named by placeholder, radios and checkboxes hidden from screen readers | Labelled fields, native radios and checkboxes in fieldsets | Everyone can sign up |
| No industry for fitness or wellness, search dead ends | 8 plain industry cards including "Something else" with a text box | Every business finds a fit |
| 4 equal items, any order | 3 ordered steps, one current, with a time for each | One clear next action |
| Ticked circles at 0 of 4 | Numbered markers that become ticks | Done should look done |
| Connect opens Settings in a new tab | Choose and connect inside the step | Nobody loses their place |
| More than a dozen channels, nothing recommended | 4 picked from the sign up answers, with the reason shown, and "See all channels" | Answers finally change something |
| What each channel needs is hidden until you start | Time and needs on every option, for example "Needs a Facebook login" | People can pick the one they can finish now |
| No way to try without a real channel | Website chat, ready instantly, plus a test message | A first reply in about a minute |
| The first reply happens somewhere else, later | A test customer messages you inside the step. Reply with one tap or type your own, and they answer back | The first useful result happens on this page |
| Lifecycle and AI Agents as setup steps | "When you're ready" links under the steps | They need conversations to be useful |
| Welcome modal and upgrade banner | Removed. A quiet trial note at the bottom | Nothing in front of the first step |
| "My New Workspace" | The workspace is named after the organization | Respect what people typed |
| Nav buttons read as "Badge" | Named buttons, `aria-current`, tooltips, Setup progress ring | Findable by everyone, and setup is easy to return to |

### Decisions and trade offs

- **Order over choice.** A stepper takes away the freedom to start anywhere.
  For a first session, one clear next step matters more.
- **Recommending a channel is a guess.** The answers make it a good guess,
  and the reason is shown ("Most yoga and fitness studios start with
  WhatsApp"), so people can disagree. "See all channels" is always one
  click away.
- **The instant website chat path could become a dead end.** It is the
  fastest way to a first reply, but a test chat is not a real customer.
  That is why its guardrail metric is "connects a real channel within 7
  days", and why WhatsApp stays preselected.
- **The Facebook login is simulated.** In the product it would be Meta's
  embedded sign up popup, which returns to this step. I didn't design its
  error states, such as a number already used with another provider. That
  is the next thing to design.
- **Cutting sign up to 6 questions** loses the phone number and "How did
  you hear about us" at sign up. Sales and marketing want both. Both can be
  asked after the first reply, when people trust the product more and the
  answer costs them less.
- **8 industry cards instead of 19** groups some industries together. The
  "Something else" text box catches the rest, and those answers show which
  groups to add.
- **Moving the upgrade prompt down** is a revenue trade off. The trial end
  date is still visible, and the prompt should come back strongly near the
  end of the trial, after people have seen value.
- **Navbar.** It follows my Figma direction: a pale rail, a workspace tile
  with a halo, rounded square states and monochrome 20px icons. The product
  is data heavy, so the chrome stays quiet. Labels live in tooltips that
  wait 400ms on the first hover and then open instantly along the rail.
  Below 640px it becomes a bottom bar.
- **Motion** is only where it explains a change, and all of it respects
  reduced motion.

  | What | Purpose | How |
  | --- | --- | --- |
  | Button and card press | Feedback | `scale(0.97)`, 140ms, strong ease out |
  | Step opens and closes | Preventing a jarring change | Grid rows 0fr to 1fr, 250ms ease in out, content fades in after |
  | Step completes | State change, a rare moment | Marker turns green and the check draws itself, progress ring fills over 500ms |
  | Steps on first load | Spatial | 40ms stagger, 6px rise |
  | Rail tooltips | Feedback | 150ms fade and scale from the left, delay only on the first one |
  | Connecting | State | Spinner in the card's indicator, then a green check |
  | Chat messages | Spatial | Each message fades and rises from its own side, 200ms ease out. Typing dots pulse, still under reduced motion |

### Directions I rejected

| Option | Why it lost |
| --- | --- |
| Keep the 4 checklist items and let people start anywhere | Freedom to start anywhere is what hides the one step that matters. A first session needs one clear next step |
| Keep sign up at 3 screens and only fix the form problems | Cleaner forms still ask for effort before any value. Phone and attribution can wait until after the first reply |
| Build a separate Inbox screen for the first reply | More screens, and it pulls people away from setup. A small chat inside the step shows the same moment without leaving the page |
| Stay at 5 components by dropping ProgressRing | Setup progress in the nav is how people find their way back, so the ring earned its place. TextField was added as a sixth instead |
| Near black primary buttons, like many modern tools | respond.io's blue is the brand. The rest of the UI went neutral so the blue does more work |

### Components

Seven components, all built on [`tokens/tokens.css`](tokens/tokens.css) and
each in Storybook with its states. The brief asks for 3 to 5. The core of
the fix uses five. I added two more because the flow needed them: TextField,
because sign up cannot ask for a business name without a text input, and
ChatPreview, because the brief's goal is "replying to a customer" and the
prototype should show that happening, not fake it with a button.

| Component | What it is for | States in Storybook |
| --- | --- | --- |
| Button | Actions | Primary, secondary, ghost, small, icons, loading, disabled |
| NavRail | Main navigation | Setup active, section active, setup progress, dot, minimal, mobile bottom bar |
| SetupStep | Ordered steps toward a goal | Active, collapsed, upcoming, complete, skipped, optional, full flow |
| OptionCard and OptionGroup | Pick one or many, as cards | Default, checked, badge, loading, done, disabled, plain, checkbox, groups, group error |
| ProgressRing | How much of a set is done | Empty, in progress, complete, small, animated |
| TextField | Short typed answers | Default, filled, error, optional, disabled, no hint |
| ChatPreview | A small conversation with a reply box | Read only, interactive, typing, replied, minimal |

Components and screens use semantic tokens only. `npm run check:tokens`
fails on any raw colour, px or font value outside `tokens/`.

### With more time

- Design the real Meta embedded sign up, including failures and "this number
  is already connected elsewhere".
- Test with 5 small business owners who have never used respond.io.
- Dark mode, since the tokens are already semantic.

---

## Task 3 · Make it reusable

- Component instructions and general rules:
  [`docs/components.md`](docs/components.md)
- Rules every AI tool reads automatically: [`AGENTS.md`](AGENTS.md) (Codex,
  Cursor), with [`CLAUDE.md`](CLAUDE.md) pointing to it (Claude Code)
- The prompt, what I corrected and what I changed in the docs:
  [`docs/prompt.md`](docs/prompt.md)
- The screen it built, a redesign of sign up step 2:
  [`screens/second-screen/`](screens/second-screen/). It is also step 2 of
  the prototype. After review I wired its Back and Continue into the flow,
  moved its layout into the shared `screens/shared/signup.css`, and added
  the "Something else" text box once TextField existed
  ([screenshot](docs/evidence/task3-second-screen.jpg),
  [with errors](docs/evidence/task3-second-screen-errors.jpg))

A fresh AI agent with no knowledge of my design work built the screen from
the docs alone. It passed the token check and the build first time, using
only existing components. I corrected two details and turned the seven gaps
it reported into new rules in the docs.

### How another team would adopt this

**Start using the components.** Publish `components/` and `tokens/` as one
internal package, `@respond/ui`. A team installs it, imports `tokens.css`
once at the root of their app, and imports components by name. They copy
`AGENTS.md` into their repo so their AI tools follow the same rules, and
add `check:tokens` to CI.

**Get updates when a component changes.** Releases use semantic versions and
a changelog (Changesets). Storybook is deployed on every release, so teams
can see changes before upgrading. Breaking changes are announced in a
#design-system Slack channel, and Renovate opens upgrade pull requests in
each repo.

**Ask for a change or a new component.** Open an issue from a "Component
request" template that asks what the team is building, a screenshot, and
which existing component came closest. The design engineering team triages
weekly. The rule while waiting is the one in the docs: don't build a one off
version inside a screen, ask first.

---

## Assumptions

- Connecting a channel and sending a first reply is the activation goal, as
  the brief says. I didn't have respond.io's real funnel numbers.
- respond.io can offer a website chat channel that works instantly in a new
  workspace, and can send a test message to it.
- The first workspace can take the organization's name without breaking
  billing or the organization and workspace model.
- The Getting started page is reached straight after sign up, as in the
  current product.
- Lotus Yoga Studio is a made up business I used for the walkthrough. Its
  answers are the defaults when the prototype opens straight on Getting
  started (`?start=setup`). Going through sign up replaces them with yours.
- Phone number and marketing attribution can be collected after
  activation without hurting sales follow up.

---

## Running it

```
npm install
npm run dev            # prototype at http://localhost:3003/screens/improved-step/
npm run dev:lan        # same, reachable from a phone on the same Wi-Fi
npm run storybook      # Storybook at http://localhost:6006
npm run check:tokens   # no raw values outside tokens/
npm run build:all      # app and Storybook into dist/, Storybook at /storybook/
```

Deployed to GitHub Pages by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
on every push to `main`. It runs the token check, then `build:all`, so the
prototype and Storybook share one site.

## Repo structure

```
README.md            links and answers for Tasks 1 to 3
AGENTS.md            rules for AI coding tools (CLAUDE.md points here)
tokens/              colour, type, spacing, radius, motion
components/          Button, ChatPreview, NavRail, OptionCard, ProgressRing, SetupStep, TextField
stories/             a Storybook story per component state, plus full screens
screens/
  improved-step/     Task 2 prototype. App.tsx runs the flow
    SignUpBusiness   sign up step 1
    GettingStarted   the fix
  second-screen/     Task 3 screen built by an AI tool, sign up step 2
  shared/            sign up layout shared by both sign up steps
docs/
  audit.md           every issue found in the walkthrough
  components.md      Task 3 instructions for AI tools and other teams
  prompt.md          Task 3 prompt, corrections and doc changes
  evidence/          screenshots before and after
scripts/
  check-tokens.mjs   fails on raw colour, px or font values
```
