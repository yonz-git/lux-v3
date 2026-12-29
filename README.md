# LUX

An AI-guided skincare **investigation** app. It helps someone whose skin has
reacted work out which of the products they already use to pause first.

> LUX is not a medical tool and does not diagnose. For anything persistent, see
> a dermatologist.

**Live:** https://iamlux.vercel.app

## What it does

1. **Investigate.** Five steps: where it shows up, skin type, known conditions,
   when it started, and the products in use.
2. **Analyse.** It compares what has been used without trouble with what is new,
   and names possible contributors, with the evidence for and against. Its
   confidence is a word, never a percentage.
3. **Follow up.** Pause one product, check in daily, and watch the trend.

It also checks whether a set of products suits a skin profile.

The analysis is rule-based: the same answers always give the same result. It is
a working prototype. Answers are saved in the browser, and there is no account.

## The design system

The system lives in code. There is no separate design file to keep in step.

| Where | What |
| --- | --- |
| [`/styleguide`](app/styleguide) | Start here: principles, colours, type, component guidance, accessibility, decisions |
| [`app/tokens.css`](app/tokens.css) | Every shared value, declared once |
| [`app/globals.css`](app/globals.css) | The twelve text styles, motion and shared rules |
| [`components/ui`](components/ui) | The components |
| [`docs/design.md`](docs/design.md) | The written spec |
| [`docs/decisions.md`](docs/decisions.md) | What was decided, and why |
| [`AGENTS.md`](AGENTS.md) | The rules anyone changing the code follows, people and AI agents |

## Run it

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000, and http://localhost:3000/styleguide for the
design system. It is built with Next.js, React and CSS Modules.

## Check it

| Command | Checks |
| --- | --- |
| `npm run typecheck` | types |
| `npm test` | the product library and the ingredient lists |
| `npm run spacing` | nothing clips when a reader widens their text spacing |
| `npm run contrast` | text contrast on rendered pixels |
| `npm run vocab` | copy never makes a medical claim |

`spacing` and `contrast` measure the running app in Chrome. Start Chrome with
`--headless=new --remote-debugging-port=9222`, then point the check at the app:

```bash
BASE=http://localhost:3000 npm run contrast
```

## Who made it

Yeon Ji Lee: product decisions, design, design system and review. The code is
written with Claude Code, under the rules in `AGENTS.md`.
