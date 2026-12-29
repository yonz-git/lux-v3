Next.js 16. Check `node_modules/next/dist/docs/` before using a Next API.

# LUX — rules

LUX: AI-guided skincare investigation web app. This repo is `lux-v3`, the redesign. Never touch `~/Claude/LUX/lux-v2`.

## Source of truth

- Design system lives in code: `app/tokens.css` (every value, declared once), `app/globals.css` (every rule), `components/ui/`, `components/layout/`.
- `/styleguide` presents it live: principles, named colours, component guidance, accessibility, decisions. Its words are in `app/styleguide/content.ts`; change a rule here, change it there.
- Figma is retired. Don't reference it.
- New visual decision = token or component change. Never a one-off value on a screen.
- Visual refs: `~/Claude/vidgen/index.html`, `~/Claude/vidgen-studio/index.html`. Inventory: `docs/component-inventory.md`.

## Read first

- Editing a file → its doc comment.
- Building or restyling a screen → `docs/design.md`.
- Changing a section's flow, surfaces or copy → `docs/decisions.md`.
- Copy about a product's effect on skin, or the investigation flow → `docs/product-brief.md`.

## Code layout

```
app/                 routes only, thin page.tsx shells
components/ui/       design system components + icons
components/layout/   app chrome: BottomNav, HubScreen, ScreenHeader, RouteAnnouncer, Snackbar
features/my-skin/    flow.ts, safety.ts, analysis.ts, profile.ts, steps, FaceDiagram
features/products/   products.ts, library.ts, search hooks, list/card/details, add tray
features/progress/   progress.ts, ProgressScreen, check-in, calendar, trend
features/check/      check.ts, check screens, CompatCard, ResultCards, CheckBasket
lib/store/           answers.ts, InvestigationProvider.tsx
lib/                 date.ts, pageTitles.ts, actives.ts
```

- Four sections, four folders. No fifth.
- New file goes in `features/<section>/` unless two sections use it.
- `components/ui/`: no opinion on content. `components/layout/`: frame around a screen. Neither imports a feature.
- Sections may import each other.
- `features/<section>/*.ts` own data and derived values. Screens don't recompute.
- `QuestionScreen`, `StepProgress` live in `my-skin` (they read `flow.ts`).
- `lib/actives.ts` is shared by analysis and CHECK. CHECK's `SCORING` stays in `check.ts`.
- Shared modules allowed to import a feature: `lib/pageTitles.ts` (step titles) and `lib/store/` (the app-wide state every section shares). `lib/actives.ts` imports a feature type only. Nothing else in `lib/` or `components/` imports a feature.

## Routes

| Route | Kind | Nav |
| --- | --- | --- |
| `/` | welcome | `none` |
| `/investigation/start` | step 1/5 | `my-skin` |
| `/investigation/skin-type` | step 2/5 | `my-skin` |
| `/investigation/conditions` | step 3/5 | `my-skin` |
| `/investigation/timing` | step 4/5 → `/investigation/profile` | `my-skin` |
| `/investigation/profile` | pushed, recap of steps 1–4 | `my-skin` |
| `/investigation/products` | step 5/5 | `products` |
| `/investigation/analysis` | pushed, retrospective analysis | `my-skin` |
| `/products` | hub, the three groups at 0 until a product is added | `products` |
| `/myskin` | hub, default, empty until step 4 | `my-skin` |
| `/myskin/empty` | prototype empty state | `my-skin` |
| `/myskin/case-study` | staged: filled profile, a week of check-ins with photos; saved answers untouched | `my-skin` |
| `/myskin/check-in` | pushed, check-in chat | `my-skin` |
| `/myskin/check-in/[date]` | pushed, only dynamic route | `my-skin` |
| `/myskin/health` | pushed, latest reading over Week / Month / All | `my-skin` |
| `/analyses` | hub, default, titled `Analysis` | `check` |
| `/analyses/no-profile` | prototype empty state | `check` |
| `/analyses/new` | pushed, build a check | `check` |
| `/analyses/analyzing` | pushed | `check` |
| `/analyses/results` | pushed | `check` |
| `/analyses/history` | pushed | `check` |
| `/styleguide` | dev tool | `none` |
| `/tweak` | dev tool, step 1 framed with a tuning panel | `none` |
| `/tweak/welcome` | dev tool, Welcome framed with a tuning panel | `none` |

- Flow step = has a progress track. Hub landing: no track, no back. Pushed view: back, no track.
- `TOTAL_STEPS` = 5. Profile and analysis are not steps. Don't add them to `STEPS`.
- Nav id `check` is labelled `Analysis`. Don't rename the id.
- Overlays (`Sheet`, not routes): selfie capture, products add tray, progress photo gallery.
- Daily check-in: modal on `/myskin` and route `/myskin/check-in`. Both render `CheckInPanel`. Don't fork. Scrim doesn't close it.
- Dialogs use Radix Dialog + `useDialogFocus` (`lib/useModalDialog.ts`). Every modal's scrim dims and blurs the page behind it (`--blur-md`).

### my-skin

- Step 1 picks places one symptom at a time. `start` is `Partial<Record<Symptom, string[]>>`. Write via `withAreas`; read via `symptomsOf` / `areasOf`.
- Typed `Other` is `answers.locationOther`.
- Selfie shutter only captures, never deletes. Each capture writes a new id.
- Safety: `Swelling` / `Rash` show `SafetyNotice`. It doesn't interrupt or gate Continue. Don't add a triage redirect. Rule in `safety.ts`.
- Profile recap reads raw answers, not `skinProfile()`. It's `force-dynamic`. Copy in `profile.ts`. Labels name their subject.
- A multi-select renders as a set (pills), never a comma list.

### Analysis

- Model and every string in `analysis.ts`.
- One route. The wait is a state. Don't split into a wizard.
- No score, bar or percentage. Confidence is a word.
- Refuses only on: no flare date, or nothing new + nothing readable. Don't add completeness gates.
- `unclear` → `unresolved-timeline` gap with the confirmation strip, no `href`.
- Reads `ownedProducts()`, not `answers.products`.
- Analysis and CHECK must not converge.

## State

- Controls start empty. Nothing pre-selected.
- Answers are saved in the browser (`STORAGE_KEY` in `answers.ts`), so a reload keeps the skin profile, products, checks and check-ins. There is no demo data.
- Hubs and their pushed screens show their empty state until `hasInvestigation()` (`progress.ts`): `ProgressEmpty`, `CheckNoProfile`. Never a hollow screen.
- Continue is gated by the step's `isComplete` in `flow.ts`. `QuestionScreen` owns the button.
- Read with `useInvestigation()`.
- Owned products: read with `ownedProducts()`, change with `useProductLibrary()`. Terms in `CONTEXT.md`.

- `InvestigationProvider` loads the saved answers on mount and writes them after every change, minus `TRANSIENT_KEYS` (drafts, queries, the open check). `RETIRED_STORAGE_KEYS` are deleted on load, never read.
- Navigate between screens with `Link` or `router`.
- Toggles use the updater form: `setAnswer(key, (prev) => …)`.
- Screens echo earlier answers. Guard for missing ones.

## Tokens and type

- Sizes are rem (16px = 1rem). Borders, hairlines, shadows, blur, breakpoints stay px.
- Write new values as a token or rem, never px (except the kinds above).
- Spacing: eight steps (`--space-xs` 4 … `--space-5xl` 48) and three roles (`--space-pill-gap` 4, `--space-gutter` 24, `--space-panel` 32). Every padding, margin and gap is one of them.
- Radius: `--radius-sm` 8 (thumbnails), `--radius-md` 16 (rows, cards inside a card), `--radius-lg` 24 (cards), `--radius-xl` 32 (sheets, chat panel, bubbles), `--radius-full` (controls). A box inside a box takes a smaller step.
- Line heights: two tokens only. `--line-height-heading` (1.2) for headings, titles, figures, item names (`t-h6`) and card overlines (`t-overline`); `--line-height-text` (1.4) for text, labels, controls, never a heading. Set by the role, never in a module.
- Twelve type roles, one per distinct look: `t-h3` `t-h4` `t-h5` `t-h6` `t-body2` `t-body3` `t-body3-body2` `t-label-sm` `t-overline` `t-metric1/2/3`. A role is a look, not a job; don't add one that renders like an existing one.
- Fonts: headings (`t-h3`, `t-h4`, Medium) and card overlines (`t-overline`) Manrope via `--font-family-display`; everything else Figtree. Values: `tokens.css`, `docs/design.md`.
- Every text uses a `t-*` class. No ad-hoc `font-size`.
- `t-a-b` = a on mobile, b on desktop, fluid between 375 and 1440. One today: `t-body3-body2`.
- Every page `<h1>` is `t-h3`.
- Which role for which job: table in `docs/design.md` § Typography. Item names `t-h6`, meta under them `t-label-sm`, reading text and chips `t-body2`, form labels and small buttons `t-body3`, sheet titles `t-h4`, card section labels `t-overline`. Never resize a role at a breakpoint in a module; a size that changes is a `t-a-b` role.
- Headings `text-wrap: balance`, text roles `pretty` (a control's one-line label shares them). No `text-wrap` in modules.
- Bind semantic colour tokens. Never primitives (`--color-indigo-*` …).
- Digits that stack: `tabular-nums`, by role.
- Never carry meaning by colour alone. Green text = `text/success-ink`.

## Components

| Component | Props |
| --- | --- |
| `Button` | `variant?: "primary" \| "secondary" \| "text"`, `size?: "lg" \| "md" \| "sm"` (56/48/42), `width?: "hug" \| "full" \| "action"`, `href?`, `icon?` |
| | large primary: `--size-button-primary` tall, a main action at most `--width-button-primary` wide (57.6 tall, 288 wide, label 16 `t-body2`, at every width) |
| `IconButton` | `label`, `variant?: "glass" \| "ring" \| "primary" \| "outline" \| "soft"`, `size?: "lg" \| "md" \| "sm" \| "xs"` (56/32/26/20), `href?`, `ref?` |
| `SmallButton` | `label`, `arrow?`, `href?`, `className?` |
| `EditToggle` | Edit/Save toggle |
| `Chip` | `label`, `selected`, `control?: "checkbox" \| "radio"`, `size?: "default" \| "compact" \| "small"` (44/36/32, 44 to touch), `tone?: "brand" \| "teal"` (teal = an answer; brand = step 1's symptom picker), `muted?`, `disabled?`, `icon?`, `onToggle` |
| `OptionRow` | `control: "radio" \| "checkbox"`, `label`, `selected`, `onSelect` |
| `RadioGroup` | `aria-label` or `aria-labelledby`, `className?`, `children` — wraps every set of radio `Chip`s or `OptionRow`s; Tab enters it once, arrow keys move and pick. Never write `role="radiogroup"` by hand |
| `Tag` | `children`, `variant?: "neutral" \| "brand" \| "answer" \| "symptom"` (the last two: soft teal / red pills, medium) |
| `TextField` | input attrs + `ref?` |
| `DateField` | `value?`, `onChange`, `id?`, `placeholder?` |
| `SearchField` | `value`, `onChange`, `placeholder?`, `label`, `action?`, `variant?: "glass" \| "clear"` |
| `SearchDropdown` | `placement: "float" \| "flow"`, `leaving?`, `heading?`; children `SearchDropdownList` > `SearchDropdownRow` (`leading`, `title`, `meta?`, `trailing?`, `onSelect?`) or `SearchDropdownNote` |
| `ChatBubble` | `from: "ai" \| "user"`, `align?`, `full?`, `size?: "default" \| "compact" \| "hero"` (hero = the orb's line on Welcome and `/analyses`, and the check-in's turns) |
| `CoachBubble` | `children`, `className?`, `bubbleClassName?` — orb beside an AI bubble, orb centred on the first line |
| `Sheet` | `open`, `onClose`, `title`, `children`, `dismiss?: "label" \| "corner"`, `dismissLabel?`, `contentKey?` (eases the height when it changes) |
| `Collapse` | `open`, `as?`, `appear?` |
| `DataCard` | `as?`, `tone?: "default" \| "calendar"` (calendar = `--gradient-calendar-card`, the face diagram's teal), `className?` |
| `CameraCapture` | `captured`, `title?`, `helper`, `onCapture`, `aside?` |
| `Orb` | `size?`, `animateIn?`, `thinking?` |
| `EmptyState` | `title`, `children` (body), `action: { label, href?, onClick? }` |

- A control that looks like one of these IS one of these. Add a variant; never restyle it in a screen module.
- Icons: `components/ui/icons.tsx`. Size via CSS or `--icon-size`. Never `width`/`height` in `icons.tsx`.

## Rules

- Buttons: hover reverses the gradient; disabled = opacity 0.4. `@property` initial values must match the tokens.
- Bottom nav: fixed, same on every screen, 3 items. Offset is `--nav-inset-bottom`, never a literal. It includes the home indicator's safe area.
- Safe area: `viewport-fit=cover`. Screen sides use `--margin-screen-left/right`, the top adds `env(safe-area-inset-top)`. A new full-screen surface does the same. `surface/frost-nav`, opaque `bg/nav` fallback, dark ink. Height ≥ 56.
- Chat bubbles: opaque, no border, one tail corner.
- Fixed-height row with a border: `min-height`, no vertical padding.
- Gradient + border: `background-origin: border-box`.
- Frosted surface: solid `prefers-reduced-transparency` fallback.
- Mobile-first. Desktop at `min-width: 1024px`. No 440/1440 queries.
- Focus ring is an `outline` (text and search fields draw it as a full-strength gradient ring). Never remove or fade it. Only `main[tabindex="-1"]:focus` turns it off.
- Every button declares its own padding.
- `surface/data` takes dark ink. `surface/data-deep` takes white. Don't swap.
- `::selection`, caret, native accents bind `bg/brand`.

### Surfaces

- System A, forms (my-skin, products, check): frosted rows, dark text, 1px `border/subtle`.
- System B, readouts (progress): `DataCard`, no stroke, `border/glass` dividers.
- Don't mix.

### Empty states

- `EmptyState` inside `HubScreen layout="plain" center="empty"`: Orb → 32 → `t-h5` title → 12 → body → `--hero-action` → action. No card. Never rebuild it in a screen.
- `center="empty"` keeps the heading at the top and sets the block low, its button on `--cta-bottom`.
- Orb + chat bubble screens (Welcome, `/analyses`): the orb and bubble are one group, centred between the top and the button, at least 32 from each. Button stays on `--cta-bottom`.
- A screen's main button rests on `--cta-bottom` (120 above the nav) at every width and height: flow Continue, `/analyses`, the empty states. Taller content pushes it down; never a per-screen offset.
- Welcome, the flow steps (Continue) and `/analyses` rest lower, on `--cta-bottom-flow` (64 above the nav).

### Selection controls

| Control | Shape | Picks | Role |
| --- | --- | --- | --- |
| Radio row | circle | one | `radio` |
| Checkbox row | square | 0+ | `checkbox` |
| Chip | pill | 0+ | `checkbox` |
| Chip (radio) | pill | one, short scale only | `radio` + `radiogroup` |

- Exclusive options ("None", "Not sure") stay checkboxes. Declared only in `EXCLUSIVE_OPTIONS`.

### Motion

- Nothing snaps. Every change animates.
- Hover uses `--ease-hover`. Enter/exit/selection use `--ease-standard` or `--ease-in-out`.
- Press = `pressable` class. No transform.
- Name `@keyframes` animations only in `globals.css`. Modules may set `animation-delay`.
- Reveals: `.reveal`, `.reveal-quick`, `.reveal-hero`, `[data-reveal]`, `[data-reveal-stagger]`. Fill mode `backwards`.
- Panels that close: `<Collapse>` (in flow) or `.drop` + `data-state="leaving"` (floating). Not `.reveal-quick`.
- Popover owner: `position: relative; z-index: 1`.
- Every `:hover` gets a `@media (hover: none)` counterpart.
- Verify motion with `getAnimations()`, not by sleeping.

## Page titles

- Every route exports `metadata` via `lib/pageTitles.ts`. Title names the kind of page.
- `RouteAnnouncer` announces and moves focus. Screens just render a `<main>`.

## Before done

- `npm run build`, `npm run typecheck` and `npm test` clean.
- `npm run spacing` if layout changed.
- `npm run vocab` if copy mentions a product's effect on skin.
- Check at 440 and 1440. Check computed values, not screenshots.
- Visible focus outline on every control.
- ARIA roles that take a name have one.
- Measure contrast by hand. A clean axe run proves nothing on gradients.
- Flow CTA behind the nav at rest is by design. No sticky footer.
