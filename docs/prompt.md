# Task 3 prompt

**Tool and model:** Claude Code, a fresh agent (Claude Opus 5.5) started with
no knowledge of the design work. It only had the repo, `AGENTS.md` and
`docs/components.md`.
**Screen built:** the redesigned sign up step 2 ("Who are your customers and
why do you chat with them"). I picked it because the audit found problems
there (a 4 option dropdown, checkboxes hidden from screen readers, a
disabled Next button), and because it needs different components from the
Task 2 screen, so it tests whether the docs work for something new.

## The exact prompt

```
You are working in the repo at /Users/galzorigoo/Desktop/Coding projects/respond-onboarding.

Build a second onboarding screen in screens/second-screen/App.tsx (plus an App.css next to it if you need layout styles). The screen is the redesigned step 2 of sign up, where a new respond.io user tells us who their customers are and why they chat with them.

Read AGENTS.md and docs/components.md first and follow them strictly. Use only components exported from components/index.ts and only semantic tokens.

What the screen needs:
- Question 1, pick one: "Who are your main customers?" Options are Consumers, Other businesses, Both, and I set up respond.io for my clients.
- Question 2, pick all that apply: "Why do you chat with customers?" Options are Booking appointments, Booking trial classes, Taking payments, Helping with online checkout, Sending quotes, Answering questions, Sending broadcasts, and Something else.
- Show that this is step 2 of 3, with a Back button and a Continue button.
- Continue is never disabled. If a question is unanswered when it is pressed, show which one inline.
- One line under the title that says why we ask and what the answers change.
- It must work on desktop and on phones.

Do not add new components and do not edit any file outside screens/second-screen/. When you are done, run `npm run check:tokens` and `npm run build` and fix any errors.

Finish with a short report: what you built, which components and tokens you used, and anything in the docs that was unclear or missing.
```

## What the tool reported

It built the screen in one pass. `npm run check:tokens` and `npm run build`
passed first time. It used only Button, OptionGroup, OptionCard and
ProgressRing, and only semantic tokens. It also listed seven places where the
docs were unclear, which was the most useful part of the test.

## What I had to correct

| What the tool did | Why it was wrong | What I changed |
| --- | --- | --- |
| Put a small ProgressRing (1 of 3 done) next to "Step 2 of 3" | A partly filled 16px ring with no number reads as a loading spinner | Removed it. "Step 2 of 3" as an eyebrow is enough |
| "Pick 1" and "Pick at least 1 reason." | It followed my rule "write numbers as digits" literally | Changed to "Pick one" and "Pick at least one reason." |
| Nothing else | Layout, errors, focus handling, phone layout, copy and accessibility were right | |

Not a mistake, but a gap. "Something else" has nowhere to type, because
there is no TextField component yet. The tool flagged it instead of
improvising one, which is what the rules ask for.

## What I changed in the docs

Every gap the tool raised became a rule in `docs/components.md`, so the next
run gets it right first time.

| Gap the tool raised | Added to the docs |
| --- | --- |
| How to show "you are on step N" | "Showing which step someone is on". Use text, not ProgressRing |
| No sign up layout example | A sign up page and Back and Continue snippet |
| Digits rule gave "Pick 1" | Digits for counts and times, words in instructions |
| No guidance on error behaviour | "Validating a form". When to show, where focus goes, when to clear, how to reach the group |
| OptionCard sounded like it needed a description | Description is optional |
| No text input or select | A "Not built yet" table that says what to do until they exist |

## After the review

When the prototype was extended to start at sign up, this screen became its
step 2. I made these changes by hand, none of them to its design:

- Added `onBack`, `onContinue` and `initial` props so the flow can drive it.
  On its own page it still works without them.
- "Step 2 of 3" became "Step 2 of 2", because sign up is now 2 screens.
- Moved its CSS into `screens/shared/signup.css` with a `signup` prefix, so
  sign up step 1 reuses it and its class names no longer clash with Getting
  started.
- Added the "Something else" text box once TextField existed. This was the
  gap the tool had flagged.
