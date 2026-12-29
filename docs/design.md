---
version: alpha
name: LUX v3
description: Glass over a pale sage canvas, one indigo, Figtree with Manrope headings, round controls — the system every lux-v3 screen is built from.
colors:
  primary: "#313560"
  primary-start: "#485780"
  primary-hover: "#242750"
  on-primary: "#FFFFFF"
  canvas-start: "#E2EDF1"
  canvas-mid: "#D3E4E7"
  canvas-end: "#B1CAD2"
  canvas-end-desktop: "#BDD6DD"
  on-surface: "#25294A"
  glass: "#FFFFFF40"
  glass-strong: "#FFFFFF66"
  glass-edge: "#FFFFFF4D"
  glass-rim: "#FFFFFFCC"
  panel: "#E6F0F04D"
  panel-edge: "#FFFFFF73"
  panel-rim: "#FFFFFF99"
  nav-bar: "#FFFFFF1A"
  nav-edge: "#FFFFFF66"
  nav-item: "#FFFFFF1F"
  sheet: "#8AB0B24D"
  data-deep: "#4F838FD9"
  progress-track: "#ECF8F9CC"
  success: "#5F8A6E"
  success-ink: "#46664F"
  warning: "#C24E47"
  error: "#82302B"
  symptom: "#B44148"
  answer: "#106A7F"
  focus: "#4D4785"
typography:
  h3:
    fontFamily: Manrope
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
  h4:
    fontFamily: Manrope
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.2
  h5:
    fontFamily: Figtree
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.2
  h6:
    fontFamily: Figtree
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.2
  body2:
    fontFamily: Figtree
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.4
  body3:
    fontFamily: Figtree
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
  body3-body2:
    fontFamily: Figtree
    fontSize: 14px → 16px, fluid 375 → 1440
    fontWeight: 500
    lineHeight: 1.4
  label-sm:
    fontFamily: Figtree
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
  overline:
    fontFamily: Manrope
    fontSize: 14.4px
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: 0.12em
  metric1:
    fontFamily: Figtree
    fontSize: 56px
    fontWeight: 300
    lineHeight: 1.2
    fontFeature: '"tnum"'
  metric2:
    fontFamily: Figtree
    fontSize: 40px
    fontWeight: 300
    lineHeight: 1.2
    fontFeature: '"tnum"'
  metric3:
    fontFamily: Figtree
    fontSize: 20px
    fontWeight: 300
    lineHeight: 1.2
    fontFeature: '"tnum"'
rounded:
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  full: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  3xl: 32px
  5xl: 48px
  pill-gap: 4px
  gutter: 24px
  panel: 32px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body2}"
    rounded: "{rounded.full}"
    padding: 0 24px
    height: 56px
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body2}"
    rounded: "{rounded.full}"
    padding: 0 24px
    height: 56px
  button-primary-disabled:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body2}"
    rounded: "{rounded.full}"
    padding: 0 24px
    height: 56px
  button-secondary:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body2}"
    rounded: "{rounded.full}"
    padding: 0 24px
    height: 56px
  button-secondary-hover:
    backgroundColor: "{colors.glass-strong}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body2}"
    rounded: "{rounded.full}"
    padding: 0 24px
    height: 56px
  button-small:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body3}"
    rounded: "{rounded.full}"
    padding: 0 16px
    height: 44.8px
  button-small-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body3}"
    rounded: "{rounded.full}"
    padding: 0 16px
    height: 44.8px
  icon-button-glass:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    size: 56px
  icon-button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    size: 56px
  icon-button-outline:
    backgroundColor: "#00000000"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
    size: 56px
  back-button:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    size: 32px
  chip:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body2}"
    rounded: "{rounded.full}"
    padding: 0 16px
    height: 44px
  chip-hover:
    backgroundColor: "{colors.glass-strong}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body2}"
    rounded: "{rounded.full}"
    padding: 0 16px
    height: 44px
  chip-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body2}"
    rounded: "{rounded.full}"
    padding: 0 16px
    height: 44px
  chip-answer:
    backgroundColor: "{colors.answer}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body2}"
    rounded: "{rounded.full}"
    padding: 0 16px
    height: 44px
  option-row:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body3}"
    rounded: "{rounded.md}"
    padding: 0 20px
    height: 56px
  option-row-selected:
    backgroundColor: "{colors.glass-strong}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body3}"
    rounded: "{rounded.md}"
    padding: 0 20px
    height: 56px
  tag:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 0 12px
    height: 26px
  tag-brand:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 0 12px
    height: 26px
  text-field:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body2}"
    rounded: "{rounded.full}"
    padding: 0 20px
    height: 56px
  search-field:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body2}"
    rounded: "{rounded.full}"
    padding: 0 16px
    height: 56px
  sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.xl}"
    padding: 20px
  sheet-close:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
    size: 56px
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 32px 24px 24px
  nav-bar:
    backgroundColor: "{colors.nav-bar}"
    rounded: "{rounded.full}"
    padding: 6px
    height: 70px
  nav-item:
    backgroundColor: "{colors.nav-item}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    size: 56px
  nav-item-active:
    backgroundColor: "#40456B12"
    borderColor: "{colors.nav-edge}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body3}"
    rounded: "{rounded.full}"
    padding: 0 20px 0 16px
    height: 56px
  step-progress-track:
    backgroundColor: "{colors.progress-track}"
    rounded: "{rounded.full}"
    height: 4px
    width: 80%
  step-progress-fill:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.full}"
    height: 4px
  trend-chart:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "{spacing.gutter}"
  trend-band:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.sm}"
    height: 44px
  trend-event:
    backgroundColor: "{colors.glass-strong}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 4px 10px
  calendar-day:
    textColor: "{colors.on-surface}"
    typography: "{typography.body3}"
    rounded: "{rounded.full}"
    size: 36px
  calendar-day-checked:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body3}"
    rounded: "{rounded.full}"
    size: 36px
  calendar-day-today:
    backgroundColor: "{colors.glass-strong}"
    textColor: "{colors.primary}"
    typography: "{typography.body3}"
    rounded: "{rounded.full}"
    size: 36px
  score-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
  score-ring:
    textColor: "{colors.on-surface}"
    typography: "{typography.h4}"
    size: 64px
  score-band-pill:
    backgroundColor: "{colors.glass-strong}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 0 10px
    height: 24px
---

# LUX v3 Design System

## Overview

LUX is an AI-guided skincare investigation app: people record what their skin
is doing, list the products they use, and get a careful, non-diagnostic
reading of what might be associated with a reaction. They use it on a phone,
briefly, often daily, sometimes while their skin is uncomfortable, so it has to
feel **calm, clear and trustworthy**. The look comes from the
references (`~/Claude/vidgen/index.html`, `~/Claude/vidgen-studio/index.html`):
glass controls over a pale sage canvas, round buttons, light headlines with the
key words in bold. The canvas gradient and the indigo are lux-v2's own; the
references' glows and dark ground were tried and dropped.
It must never look clinical (white, grey, cold), never look like a video tool
(lilac glows, dark editor chrome), and never shout (more than one primary
action, bright fills).
The values here are mirrored in code: `app/tokens.css` (every value, declared
once) and `app/globals.css` (every rule), plus the components in
`components/ui/` and `components/layout/`. `/styleguide` presents the
system live, from the real tokens and components. `docs/design.html` is a
snapshot from 9 Dec 2026 and no longer matches. If the code and this
file disagree, fix whichever is wrong in the same change, never one alone.

## Colors

Each colour has one job. `primary` `#313560` is the action: the main button, a
selected option row, a checked-in day, and step 1's symptom picker. Teal
(`--color-bg-answer`, and the chip's `tone="teal"`) is an answer about someone's
skin. Red (`--color-bg-symptom`) is a symptom.
The primary action paints it as a left-to-right gradient from `primary-start`
`#485780`, which reverses on hover; `primary-hover` `#242750` is the dark end
of a selected chip's shade. The ground is the canvas gradient
(`canvas-start` → `canvas-mid` → `canvas-end`, at 165° on mobile and 136° to
`canvas-end-desktop` on desktop).
Everything that sits on the canvas is made of white at low strength: `glass`
(25%) for controls, `glass-strong` (40%) for hover and a selected row, a 1px
`glass-edge` (30%) and a `glass-rim` highlight along the top. Boxes are
`panel` (`#E6F0F0` at 30%, with a 45% `panel-edge` and a 60% `panel-rim`) and
the `sheet` (lux-v2's sage tray at 30%). The panel was 55% until the canvas
review called it "too white and bright"; every card now draws 30% — the
question panels, and `DataCard` on Progress and Check. The nav is lighter still: a 10%
`nav-bar` with a 40% `nav-edge`, its circles `nav-item` at 12%. There is no
opaque white fill anywhere.
Text is `on-surface` `#25294A`, one ink for all of it: hierarchy comes from
size and typeface, not from grey. The lowest it measures in the app is 6.0:1,
on the calendar. White on the primary gradient measures 7.1:1 at its light end
and 11.6:1 at its dark end.
`success`, `warning` and `error` are fills only — dots, rings, bars — and
always travel with a word, because `warning` and `error` share a hue. Green
TEXT uses `success-ink` (`success` is 3.3:1 as 12px text, `success-ink` 5.4:1).
The compatibility bands map to them: Compatible = `success`, Risky =
`warning`, Avoid = `error`. Alpha colours are written `#RRGGBBAA`.

## Typography

Twelve roles, one per distinct look. A role is a look, not a job: a chip
label and reading text render the same, so they share `t-body2`. Headings
(`t-h3`, `t-h4`) and card overlines are Manrope; everything else is Figtree,
a friendly sans that holds up at 12px. Every role is Medium (500) except the
ExtraBold overline and the Light figures: 400 read too faint on the glass.
The hierarchy is carried by size and the change of face, not colour or weight.

**Two line heights.** Headings, titles, figures and card overlines sit on
`--line-height-heading` (1.2); text, labels and controls on
`--line-height-text` (1.4). The trend card's one-line title is the single
exception, closed up to 0.5 from 430.

| Role | Size | Used for |
| --- | --- | --- |
| `t-h3` | 22 Manrope | every page `<h1>`, a wait state's title |
| `t-h4` | 20 Manrope | sheet and tray titles |
| `t-h5` | 18 | a card's headline, an empty state's title, the chat panel's lead |
| `t-h6` | 16 | a product or item name, wherever it appears |
| `t-body2` | 16 | reading text, chips, large button labels, a question's heading |
| `t-body3` | 14 | supporting text, form labels, list headings, small button labels, the nav |
| `t-body3-body2` | 14 → 16 | option rows, disclosures, helper text |
| `t-label-sm` | 12 | meta under a name, pills, tags, chart axes, fine print |
| `t-overline` | 14.4 ExtraBold caps | a card's section label, trimmed to the capitals |
| `t-metric1/2/3` | 56 / 40 / 20 Light | figures, tabular |

`t-label-sm` (12) is the floor; FaceDiagram's labels, which scale with the
diagram, stop at `--font-size-floor` (11).
A screen never writes a font-size, weight or line height, and never resizes a
role at a breakpoint. A size that changes with the width is its own `t-a-b`
role; there is one, `t-body3-body2`, fluid between 375 and 1440 with
`clamp(min, rem + vw, max)`. Headings balance their lines; text roles wrap
`pretty`, which changes nothing on a control's one-line label.
**Units:** every size is rem (16px = 1rem), so the whole ramp follows the
reader's browser text size. The px sizes above are at the default 16px root.

## Layout

**Safe area.** The page runs edge to edge (`viewport-fit=cover`). Screen
side margins are `--margin-screen-left/right` (24, or the device's safe area
where wider), the top padding adds `env(safe-area-inset-top)`, and the nav's
gap to the bottom edge, `--nav-inset-bottom`, never falls inside the home
indicator's area. On a device without insets nothing changes.

The spacing scale has eight steps: 4 · 8 · 12 · 16 · 20 · 24 · 32 · 48,
written in rem (0.25rem … 3rem) so spacing grows with the reader's text size.
Every padding, margin and gap is one of them. Three roles name the gaps the
layouts repeat: `pill-gap` (4) between items in one cluster (pills, chips,
tags, controls), `gutter` (24) for a screen's edge and a card's padding, and
`panel` (32) for a panel's top padding. Reach for a role first, a step second.
Larger distances are layout tokens, not steps: the main button rests
`--cta-bottom` (120) or `--cta-bottom-flow` (64) above the nav, a phone
modal floats `--sheet-float` (3vw) from the edges, and a hero's text sits
`--hero-action` above its button.
Inside a panel the rhythm is label → 20 → body → 20 → controls → 44 → the
round-button row. Density is comfortable, never tight: fields and round
buttons are 56 tall, answer chips 44 (the touch floor), and they sit 4 apart,
which reads as one group with room to tap.
A question screen runs: 24 from the top, the header row, 16, the progress
track, 24, the centred step title, 24, the step's panels 24 apart, 24, then
Continue. Continue follows the content; it is not pinned to the bottom.
Mobile is the design frame (390–440 wide); desktop starts at 1024 and caps the
content column (question screens at 640). Breakpoints are mobile-first; never
write a 440 or 1440 query.
The bottom nav floats 16 above the screen edge (24 on desktop) and every
screen reserves clearance for it.

## Elevation & Depth

Depth comes from glass, not shadows. A surface is lifted by its fill
strength, its 1px `glass-edge` and the white highlight along its top edge
(`inset 0 1px 0`, 80% on glass, 90% on panels), over a `backdrop-filter` blur
(10px on glass, 12px on panels) that keeps the canvas visible through it.
Real drop shadows are reserved for two things: the primary action
(`0 8px 18px` indigo at 30%, plus a 25% white top highlight), which is what
makes it read as the one thing to press, and the sheet (`0 14px 30px` at 35%),
which sits above everything. Glass never goes on glass; a panel can hold glass
controls because a panel is a frost box, not glass.
Every translucent surface has a solid fallback under
`prefers-reduced-transparency`.

## Shapes

Everything a finger touches is round. Buttons, chips, tags, fields and the nav
are full pills (`full`); round buttons are circles. Boxes take four steps of 8,
and step down as they nest: the sheet, the chat panel and the chat bubble are
`xl` (32); a card or panel is `lg` (24); a card, photo or option row inside one
is `md` (16); thumbnails and the smallest parts are `sm` (8). An inner box is
never as round as the box around it; a popover floats, so it keeps its own
step. Drawn details keep their own corner: the bubble's 1px tail, the
checkbox's 6.

## Components

**Buttons.** `button-primary` is the one primary action on a screen: 56 tall,
the primary gradient, the brand shadow, white `t-body2` label. Hover runs the
gradient end for end over 400ms; pressed adds a 14% dark overlay (never a
scale); disabled fades the whole control to 40%. `button-secondary` is glass.
`button-small` is the 44.8-tall glass pill for `Save & exit` and similar; a
leading glyph takes `primary`. `button-small-primary` is the same pill in flat
`primary` for a small action that commits, such as step 1's `Save`.
**Round buttons.** `icon-button-glass` (`+`, camera, note), `icon-button-primary`
(the indigo circle for submit or continue) and `icon-button-outline` (back on a
bare canvas) are 56 circles; `back-button` in a page header is a 32 glass
circle with the arrow and a 44 touch area. Every one has a written accessible name.
**Selection.** `chip` answers a question: glass, 44 tall, an optional leading
glyph in `primary`; selected is teal with a white label; only step 1's
symptom picker uses `chip-selected`, the primary colour shading to `primary-hover`. A single-select group is a
`RadioGroup`, so the arrow keys move between the choices. `option-row` is for longer answers; selected firms the edge to
`primary` over `glass-strong`. `tag` is read-only; `tag-brand` marks something.
**Fields.** `text-field`, `search-field` and the date field are glass pills,
56 tall.
**Question panel.** Every investigation question is a `panel` padded
32/24/24: the question as a `t-body2` led by the sparkle glyph, an
optional hint in `t-body3`, then its answers 20 below — chips in a wrapping
row 4 apart, or option rows 8 apart. Two questions on one step are two panels.
**Sheet and panel.** Every overlay is the `sheet`: sage frost, 32 corners,
a dialog centred in the screen at every width (`inset` from its sides on
mobile, 640 wide at most), a title row of the LUX orb
(50px) + `t-h4` + a `sheet-close` glass circle, and a `panel` inside it.
`panel` is also every card and readout.
**Bottom nav (built).** `nav-bar` is a glass pill holding three `nav-item`
glass circles (My skin, Analysis, Products); the current section is
`nav-item-active`, which stretches into a pill with its glyph and `t-body3`
label. It is a tint on glass (`--color-nav-item-active`, #40456B at 7%, with
the circles' own white edge and rim), never the solid brand: the solid indigo
pill belongs to the screen's one main action, and the nav must not compete
with it. The others show the glyph only and carry the section name as their
accessible name.
**Welcome (kept from lux-v2).** The orb, the reply bubble, the 62-tall
`Create skin profile` button and the disclaimer stay where v2 had them; only
the nav is new.
**Step progress (decided: lux-v2's).** A 4px `step-progress-track` at 80% of
the column (400 on desktop) with a `primary` `step-progress-fill`; the fill
grows from the step you came from.
**Trend chart (built).** In a `trend-chart` panel: an `overline`
("Symptoms · last 14 days"), a one-line reading in `t-body2` ("From
moderate to mild in 10 days"), then a smooth 2px `primary` line over three
EQUAL `trend-band` stripes labelled Mild, Moderate, Severe; a dashed line and a
`trend-event` pill mark when a product started; every day of the 14 is
labelled under the chart, today in `primary` SemiBold, the months named at the
left. The x axis is the calendar, so a day without a check-in is a gap. The
bands fold the check-in's five severity words into three — Clear and Mild,
Moderate, Severe and Very severe — with edges at 3.5 and 6.5, so a dot's band
is always the word its record uses.
**Calendar (built).** A Monday-first month grid in a `panel` — the date
picker's week, so the app has one: month name and two 44 glass arrows, weekday
initials, `calendar-day-checked` indigo discs (each a link to its record),
a 1.5px `primary` ring on `calendar-day-today`, plain `calendar-day` numbers
otherwise and muted ones for days still to come; a legend names both marks.
**Score cards (built).** A grid of `score-card`s, two to a row under an
`overline`: a 64px `score-ring` (band-coloured arc on a white track, the score
in Light), the product name and brand, and a `score-band-pill` with a
band-coloured dot and the band word — on every card, since Risky and Avoid
differ only in lightness. The whole card is a button; its detail (the bar,
the risky ingredients, the recommendation) opens in the `sheet`. A product not
yet analysed is the same card with an empty ring and a `tag`.
**Face diagram (kept from lux-v2).** The face card follows step 1's panel; a
picked region is v2's teal glass (`#13758C` at 89%).
**The other pages (built, 1 Oct 2026 — the pages round).** The routes with no
canvas board were moved onto this vocabulary, with no new shape:
- every card is the `panel` — DataCard, the skin-profile card, the face and
  gallery cards, the recap's blocks (`canvas-card` is the panel now), the
  calendar (its sheet-sage override is gone);
- every row that is a box is the `panel` at 24 — the Products hub's groups,
  `/analyses/new`'s product rows, `/analyses/history`'s rows; a card inside one of
  those boxes is `glass` at 16;
- the skin profile's answers are read-only `glass` pills, 32 tall (a control
  is 44), dark ink; card overlines are `overline` at its own size;
- the deep-sage tier is gone: the add-product tiles, the basket rows and the
  results' emphasis block are `glass` with dark ink; the basket bar is the
  panel floating with the nav's shadow;
- the check-in's answers are plain chips.
Chat (bubbles, the check-in panel) stays v2's, as Welcome does.
**Not designed yet:** the undo bar, the safety notice, the analysing state,
the empty states — reskinned only by the tokens they already read.

## Do's and Don'ts

**Do**
- Do take every value from a token, a role or a component; a new look means a
  new token here and in `app/tokens.css` first.
- Do keep one primary action per screen, and make "selected" the primary
  colour every time.
- Do use glass for controls and panels for boxes, each with its edge and top
  highlight.
- Do pair every status colour with a word (band pills, legends).
- Do give every control a touch area of at least 44 (`.tap-target` when it
  looks smaller; calendar days are 40) and a visible focus outline.
- Do check a screen at 390/440 and at 1440, and measure contrast on the real
  pixels before calling it done.

**Don't**
- Don't use an opaque white fill — not on a tag, a button, a card or a close
  button.
- Don't add gradients beyond the canvas and the primary gradient; no glows, no
  dark ground.
- Don't set text below 12px, or a weight outside the five loaded.
- Don't put glass on glass, or a solid card on the canvas.
- Don't draw an icon inline on a screen or size it with width/height; use
  `components/ui/icons.tsx` and `--icon-size`.
- Don't show a percentage or score on the investigation analysis — confidence
  there is a word. Scores belong to compatibility checks only.
