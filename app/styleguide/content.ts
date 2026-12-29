/** The words on `/styleguide`. Every claim here is checked against the code. */

export const TOTALS = [
  { now: 261, before: 363, label: "tokens" },
  { now: 12, before: 32, label: "text styles" },
  { now: 11, before: 23, label: "spacing values" },
  { now: 5, before: 12, label: "corner sizes" },
];

export type ColourRole = { name: string; token: string; use: string };

export const COLOURS: { group: string; note: string; roles: ColourRole[] }[] = [
  {
    group: "Ground and surfaces",
    note: "Everything is glass over one sage canvas. No card or control has an opaque white fill.",
    roles: [
      { name: "Canvas", token: "--gradient-canvas-mobile", use: "The page behind every screen" },
      { name: "Panel", token: "--color-panel-data", use: "Cards and question boxes" },
      { name: "Glass", token: "--color-glass", use: "Chips and round buttons" },
      { name: "Sheet", token: "--surface-sheet", use: "Anything that opens over a page" },
    ],
  },
  {
    group: "Meaning",
    note: "Each colour has one job, so it can be read before the words are.",
    roles: [
      { name: "Action", token: "--gradient-brand", use: "The one main button on a screen" },
      { name: "Answer", token: "--color-bg-answer", use: "What someone told us about their skin" },
      { name: "Symptom", token: "--color-bg-symptom", use: "A reported symptom" },
      { name: "Routine", token: "--gradient-routine", use: "The routine and progress cards" },
    ],
  },
  {
    group: "Ink",
    note: "One main text colour. Hierarchy comes from size and typeface, not from grey.",
    roles: [
      { name: "Ink", token: "--color-text-primary", use: "Text and icons" },
      { name: "On dark", token: "--color-text-on-brand", use: "Text on action, answer and symptom" },
      { name: "Focus", token: "--color-border-focus", use: "The keyboard focus ring" },
    ],
  },
  {
    group: "Status",
    note: "Always beside a word, because risky and avoid are close in hue.",
    roles: [
      { name: "Compatible", token: "--color-feedback-success", use: "Works with the skin profile" },
      { name: "Risky", token: "--color-feedback-warning", use: "Needs attention" },
      { name: "Avoid", token: "--color-feedback-error", use: "Conflicts with the skin profile" },
    ],
  },
];

export const TYPE: { role: string; sample: string; spec: string; use: string }[] = [
  { role: "t-h3", sample: "Welcome back", spec: "22 Manrope Medium", use: "Page titles" },
  { role: "t-h4", sample: "Add a product", spec: "20 Manrope Medium", use: "Sheet titles" },
  { role: "t-h5", sample: "No skin profile yet", spec: "18 Medium", use: "A card's headline" },
  { role: "t-h6", sample: "Moisturizing Cream", spec: "16 Medium, tight", use: "Item names" },
  { role: "t-body2", sample: "Pick everything that applies.", spec: "16 Medium", use: "Reading text, chips, large buttons" },
  { role: "t-body3", sample: "Approximate start date", spec: "14 Medium", use: "Labels, small buttons, the nav" },
  { role: "t-body3-body2", sample: "Less than a week", spec: "14 to 16 Medium, fluid", use: "Option rows, helper text" },
  { role: "t-label-sm", sample: "Last check-in: today", spec: "12 Medium", use: "Details, pills, chart axes" },
  { role: "t-overline", sample: "Skin profile", spec: "14.4 Manrope ExtraBold caps", use: "A card's section label" },
  { role: "t-metric1", sample: "3", spec: "56 Light", use: "A card's main figure" },
  { role: "t-metric2", sample: "44", spec: "40 Light", use: "Figures side by side" },
  { role: "t-metric3", sample: "98", spec: "20 Light", use: "A score in its ring" },
];

export const RADII = [
  { token: "--radius-sm", use: "Thumbnails" },
  { token: "--radius-md", use: "Rows, cards in cards" },
  { token: "--radius-lg", use: "Cards" },
  { token: "--radius-xl", use: "Sheets, bubbles" },
  { token: "--radius-full", use: "Controls" },
];

export type Spec = {
  use: string[];
  avoid: string[];
  options: [string, string][];
  access: string[];
};

export const BUTTON: Spec = {
  use: [
    "One main action moves the screen forward: Continue, Start analysis.",
    "A second, quieter action sits beside it: use secondary.",
    "The action goes to another page: give it an href, so it is a real link.",
  ],
  avoid: [
    "The screen already has a primary button. A second one competes with it.",
    "The person is choosing an answer. Use a chip or an option row.",
    "The action is a single glyph, such as close or add. Use a round button.",
  ],
  options: [
    ["variant", "primary, secondary, text"],
    ["size", "lg 56 (primary 57.6), md 48, sm 42"],
    ["width", "hug its label, full, or action: 288 at most"],
    ["icon", "one glyph before the label"],
  ],
  access: [
    "A disabled link becomes a real disabled button, so it cannot be focused or followed.",
    "Pressing darkens the button instead of shrinking it, so touch gets feedback without movement.",
    "The label is centred on its lowercase letters, where the eye reads the middle.",
  ],
};

export const CHIP: Spec = {
  use: [
    "Answers are short, one to three words, and can sit side by side.",
    "Several answers can be true at once: Sensitive and Acne-prone.",
    "One answer from a short scale, from Much better to Much worse: set control to radio.",
  ],
  avoid: [
    "Answers need a sentence. Use option rows.",
    "It only shows information. Use a tag, which cannot be tapped.",
    "It starts something. Use a button.",
  ],
  options: [
    ["control", "checkbox for many, radio for one"],
    ["tone", "teal for answers, brand for step 1's symptom picker"],
    ["size", "default 44, compact 36 for the check-in, small 32"],
    ["muted", "chosen, but not the one being edited"],
  ],
  access: [
    "Screen readers hear a checkbox or a radio button with its state, not a plain button.",
    "In a single-choice set, Tab enters once and the arrow keys move between answers.",
    "Compact and small chips keep a 44 high touch area around a smaller pill.",
    "There is no pressed state: the chip fills at once, and the fill is the feedback.",
    "Nothing is chosen in advance, so every answer is the person's own.",
  ],
};

export const SHEET: Spec = {
  use: [
    "A short task belongs to the page behind it: adding a product, taking a photo.",
    "Someone wants the detail behind a card, then to carry on where they were.",
  ],
  avoid: [
    "The content is a destination people come back to. Give it a page.",
    "It only confirms that something happened. Use the snackbar.",
    "One sheet would open another. Change what the first one shows instead.",
  ],
  options: [
    ["dismiss", "label at the foot, or corner ✕ for a task with its own buttons"],
    ["dismissLabel", "Done, unless closing means something else, such as Cancel"],
    ["contentKey", "names the current view, so the height eases when it changes"],
  ],
  access: [
    "Focus moves into the sheet, stays there, and returns to the control that opened it.",
    "Escape, the scrim and the visible exit all close it.",
    "The title is always announced, even when the design shows none.",
    "Tall content scrolls inside, so the sheet never runs off the screen.",
  ],
};

export const SHEET_STATES = [
  ["Opening", "Fades in over 320ms while the page behind it dims and blurs."],
  ["Changing", "Eases from the old height to the new one over 500ms."],
  ["Closing", "Fades out over 300ms, then focus goes back."],
];

export const DECISIONS = [
  {
    date: "29 Dec 2026",
    title: "Five corner sizes, one nesting rule",
    why: "Twelve corner sizes had built up, and cards of the same material used two of them. A box inside a box now takes the next step down.",
    cost: "Sheets lost corners shaped to follow the phone's own.",
  },
  {
    date: "21 Dec 2026",
    title: "Twelve text styles, named by look",
    why: "There were 32 styles, one per job, and many looked identical. A chip label and body text now share a style because they look the same.",
    cost: "A name no longer says where a style is used, so this page has to.",
  },
  {
    date: "21 Dec 2026",
    title: "Eight spacing steps, three roles",
    why: "Pairs like 14 and 16 were too close to tell apart. Most rounded up, to keep the layout generous.",
    cost: "Chips went the other way, to 16, so short answers still fit two rows on a small phone.",
  },
  {
    date: "21 Nov 2026",
    title: "Body text is Medium, not Regular",
    why: "Regular weight read too faint on translucent surfaces.",
    cost: "Weight can no longer separate a label from its value. Size and typeface do that.",
  },
  {
    date: "19 Nov 2026",
    title: "Sheets open in the centre, on phones too",
    why: "Searching for a product in a sheet docked to the bottom edge felt uncomfortable.",
    cost: "The swipe down to close went with it.",
  },
  {
    date: "5 Sep 2026",
    title: "No percentage on the investigation",
    why: "The analysis is a judgement from a few rough answers. A number would dress it up as a measurement, so confidence is a word.",
    cost: "Product checks keep their score, so the two results look different on purpose.",
  },
];

/** lowest reading on rendered pixels across the app at 375 and 1440 wide */
export const CONTRAST = [
  { pair: "Ink on the canvas", ratio: "6.9" },
  { pair: "Ink on a card", ratio: "9.3" },
  { pair: "Ink on the calendar, the darkest light card", ratio: "6.0" },
  { pair: "Ink on a sheet", ratio: "8.6" },
  { pair: "White on the main button", ratio: "7.1" },
  { pair: "White on a teal answer", ratio: "5.0" },
  { pair: "White on the routine card", ratio: "4.8" },
  { pair: "Text in a symptom tag", ratio: "4.6" },
];

export const LIMITS = [
  "Controls have a touch area of at least 44, even when they look smaller. The small button is the exception, at 42.",
  "Days in the calendar and the date picker are 40, because seven columns have to fit a phone. The narrowest phones leave a little over 30.",
  "The face regions reach 44 on most phones. On a small one they stop where the next region starts: 43 at 375 wide, 35 at 320.",
];
