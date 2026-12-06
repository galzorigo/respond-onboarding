# Onboarding audit

Every usability issue, accessibility gap and nitpick I found going through
respond.io onboarding as a new user, from the first sign up question to the
empty Inbox. The README picks the three that matter most. This file is the
full list.

**Walkthrough.** December 6, 2026, desktop Chromium at 1300 × 835, a new
organization on the free Growth trial. I played a small B2C business, "Lotus
Yoga Studio", 1 to 10 people, that books appointments and trial classes and
takes payments. Screenshots are in [`evidence/`](evidence/). I stopped at the
Facebook login when connecting WhatsApp, because it needs real Meta
credentials.

**Severity.** *High* blocks or loses people. *Medium* slows them or confuses
them. *Low* is polish. *A11y* means it fails people using a keyboard or
screen reader.

---

## Sign up step 1 · Tell us more about your business

Evidence: [01](evidence/01-step1-empty.jpg), [02](evidence/02-step1-url-error-layout-shift.jpg), [03](evidence/03-step1-filled.jpg)

| # | Issue | Severity | My fix |
| --- | --- | --- | --- |
| 1 | Next stays disabled with no hint about which required field is missing | High | Keep Next enabled. On press, mark the missing fields inline and move focus to the first one |
| 2 | No industry fits fitness, wellness, sports or yoga. Searching "fitness" or "yoga" ends at "No items match your search" with no way forward, even though "Other" exists | High | Add Fitness and wellness. Match search on synonyms. When nothing matches, offer "Use yoga as Other" right there |
| 3 | With one search result left, Enter does nothing. You have to press the down arrow first | Medium | Highlight the first match automatically so Enter picks it |
| 4 | The website error message pushes every field below it down. My next click landed on the wrong place | Medium | Reserve the space for the message, or show it in the field's helper line |
| 5 | Error says "Please enter a valid URL", but `lotusyoga.com` without https is accepted, so the rule is unclear | Low | "Add your website, like lotusyoga.com" |
| 6 | The six team size radio buttons do not appear in the accessibility tree at all | A11y | Use native radio inputs in a fieldset with a legend |
| 7 | Text inputs are named by their placeholder ("E.g. respond"), not their label | A11y | Connect each label to its input |
| 8 | The theme toggle and language button have no accessible name. Screen readers say "button" | A11y | `aria-label="Switch to dark mode"`, `aria-label="Language, English"` |
| 9 | "Have an account? Sign in" shows to someone who is already signed in | Medium | Remove it after sign up. Clicking it mid setup risks losing progress |
| 10 | The greeting "Hello Gal Zogi 👋" is small grey text. The heading "Tell us more about your business" says "more" before anything was asked | Low | One heading, "Tell us about your business", with the greeting as a friendly eyebrow |
| 11 | Team sizes use hyphens ("1-10"), and the 11 to 20 bucket is very narrow next to 201 to 1,000 | Low | "1 to 10" style labels, and buckets that match how pricing or routing uses them |
| 12 | Placeholders show the respond.io brand ("E.g. respond", "E.g. www.respond.io") and capitalise "E.g." | Low | Neutral examples, or no placeholder with the example in helper text |
| 13 | The step counter and Next sit far below the form, with no visible progress | Low | A progress indicator at the top, Next directly under the last field |
| 14 | Every industry starts with an emoji, read aloud as "automobile, Automotive" | A11y | Hide decorative emoji from screen readers |
| 15 | The language picker says "Language" with a UK flag instead of the current language | Low | Show "English" |

## Sign up step 2 · Help us get to know your organization

Evidence: [04](evidence/04-step2-empty.jpg), [05](evidence/05-step2-filled.jpg)

| # | Issue | Severity | My fix |
| --- | --- | --- | --- |
| 16 | The eight reason checkboxes do not appear in the accessibility tree | A11y | Native checkbox inputs in a fieldset |
| 17 | "Who are your main customers?" hides 4 options in a dropdown. That is an extra click and hides the choices | Medium | Show them as radio cards. Task 3 builds this |
| 18 | You can pick only one type of customer, but many businesses sell to both | Medium | Add "Both" |
| 19 | "Clients needing support to set up respond.io" is unclear. It means agencies and partners | Medium | "I set up respond.io for my clients" |
| 20 | No "pick all that apply" hint on a multi select | Low | Add the hint |
| 21 | "Others" | Low | "Something else" |
| 22 | Nothing says why these questions are asked or what the answers change | Medium | One line, "We use this to recommend channels and set up your inbox" |
| 23 | The heading repeats step 1's intent ("Help us get to know your organization") | Low | Name what this step is about |
| 24 | Back keeps answers. Good. "Others" opens a text field and focuses it. Good | Works | Keep |

## Sign up step 3 · Last step, let's set up your profile

Evidence: [06](evidence/06-step3-empty.jpg), [07](evidence/07-step3-filled.jpg)

| # | Issue | Severity | My fix |
| --- | --- | --- | --- |
| 25 | The label says "What is your phone number?" but the input's accessible name says "Enter your organization phone number". Personal or business? | Medium | Decide, then use one name everywhere |
| 26 | The phone number's purpose is never given, and the privacy note is a large blue box louder than the fields | Low | Helper text, "For setup help from our team. We never share it" |
| 27 | "How did you hear about us?" is required. A marketing question blocks someone from starting | Medium | Make it optional, or ask after the first reply |
| 28 | The source dropdown opens over Back and Get started | Low | Open upward, or limit its height |
| 29 | "Let's set up your profile", then two of the three fields are about the business and marketing | Low | Match the heading to the fields |
| 30 | While creating, the button turns into a spinner with no text | Low | "Creating your workspace" |

## Arriving in the product

Evidence: [08](evidence/08-trial-toast-grammar.jpg), [09](evidence/09-welcome-modal-and-toasts.jpg), [14](evidence/14-workspace-named-my-new-workspace.jpg)

| # | Issue | Severity | My fix |
| --- | --- | --- | --- |
| 31 | The organization name I typed is not used. The workspace is called "My New Workspace", and the avatar, toast and tab title all say so | High | Name the first workspace after the organization |
| 32 | Toast grammar: "Your organization have activated trial subscription successfully." | Low | "Your 7 day Growth trial has started" |
| 33 | Two toasts overlap in the corner | Low | Stack them, or only show the important one |
| 34 | A welcome modal covers the checklist straight away. It promotes six features and none of them is connecting a channel. "Explore now" only closes it | Medium | Remove it. The checklist is the welcome |
| 35 | "Upgrade now to avoid service disruption!" shows in the first minute of a 7 day trial | Medium | A quiet trial note. Bring the upgrade prompt forward near the end of the trial |
| 36 | The greeting changes from "Hello Gal Zogi" to "Hello, Gal!" | Low | One greeting style |

## Getting started checklist

Evidence: [10](evidence/10-getting-started.jpg)

| # | Issue | Severity | My fix |
| --- | --- | --- | --- |
| 37 | Four items with equal weight and no order. Connecting a channel is the only one that leads to value, but nothing says so | High | An ordered list with one current step |
| 38 | Every item has a ticked circle while progress says 0 of 4. They look done | Medium | Numbered markers that turn into ticks when done |
| 39 | "Learn how Lifecycle helps…" is reading, and "Got it!" counts it as progress. Its stages (New Lead, Hot Lead, Payment, Customer) are generic sales stages and ignore the booking answers | Medium | Move it out of setup. Base the default stages on the answers |
| 40 | The AI Agent button is purple while every other main button is blue. You can set up an AI agent before any channel exists to bring it messages | Medium | Offer the AI agent after a channel is connected |
| 41 | Invite shows four or more identical rows of email, access level and Invite, each with its own button | Low | One invite link, or one field that accepts several emails |
| 42 | The top bar's "Onboarding checklist" button is shown while you are on the checklist | Low | Hide it on this page |
| 43 | The decorative channel illustration takes half the card | Low | Use the space for the choice itself |
| 44 | Only one item can be open at a time | Low | Fine for a stepper. Open the current step by default |

## Navigation rail

| # | Issue | Severity | My fix |
| --- | --- | --- | --- |
| 45 | Nine icon only items, so a new user hovers each one to learn what it is | Medium | Tooltips that open instantly after the first, and a clear Setup item that shows progress |
| 46 | The nav buttons are announced as "Badge" by screen readers | A11y | `aria-label` with the section name, `aria-current="page"` on the active one |

## Connecting a channel

Evidence: [11](evidence/11-channel-catalog-new-tab.jpg), [12](evidence/12-whatsapp-connect.jpg)

| # | Issue | Severity | My fix |
| --- | --- | --- | --- |
| 47 | "Connect Channel" opens a new browser tab. The checklist is left behind in the old tab | High | Connect in place, inside the setup step |
| 48 | The catalog lives in Workspace settings next to about 20 settings links. That is the wrong context for a first run task | Medium | Bring the choice to setup |
| 49 | More than a dozen channels with equal weight. Nothing is recommended from the answers given two screens earlier | High | Recommend 3 or 4 based on the answers, and explain why |
| 50 | Card descriptions are cut off mid word ("…to enabl…") | Low | Shorter copy that fits |
| 51 | The All tab lists WhatsApp Business Platform and Messenger twice, once under Business Messaging and again under Calls | Low | One card per channel, with a capability tag |
| 52 | Two WhatsApp cards (Business Platform API and Cloud API), and a third path on the next page ("WhatsApp Business App? Click here") | High | One WhatsApp option that asks the one question that decides the path |
| 53 | Telnyx's Connect button is greyed out with no reason | Low | Say why, for example which plan it needs |
| 54 | The WhatsApp page uses jargon ("a number already connected to another partner"), has three ways forward, and four help routes. The video is a recording of the page itself | Medium | One main action, time and needs stated up front, help in one place |

## Inbox

Evidence: [13](evidence/13-inbox-popup-over-empty-state.jpg), [14](evidence/14-workspace-named-my-new-workspace.jpg)

| # | Issue | Severity | My fix |
| --- | --- | --- | --- |
| 55 | A third popup, in a dark theme the rest of the app does not use, repeats what the empty state behind it already says. Its buttons are "Close" and "How?" | Medium | Remove it. The empty state is enough |
| 56 | "Looks Like Your Inbox Is Empty" is in title case, everywhere else uses sentence case | Low | "Your inbox is empty" |
| 57 | There is no way to try replying without connecting a real channel | High | A website chat or test message path that works instantly |
| 58 | Organization and workspace are never explained. The switcher shows "Lotus Yoga Studio" with a gear and "My New Workspace" under it | Medium | Explain it the first time, or hide the second level until someone has two workspaces |

---

## What worked

- Bare domains like `lotusyoga.com` are accepted.
- The industry dropdown opens from the keyboard and has search.
- Back keeps every answer.
- The phone field fills in the country code from location, and is optional.
- Nav tooltips exist on hover.
