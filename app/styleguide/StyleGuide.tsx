"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { SmallButton } from "@/components/ui/SmallButton";
import { Chip } from "@/components/ui/Chip";
import { RadioGroup } from "@/components/ui/RadioGroup";
import { CloseButton } from "@/components/ui/CloseButton";
import { OptionRow } from "@/components/ui/OptionRow";
import { Tag } from "@/components/ui/Tag";
import { TextField } from "@/components/ui/TextField";
import { DateField } from "@/components/ui/DateField";
import { SearchField } from "@/components/ui/SearchField";
import { ChatBubble } from "@/components/ui/ChatBubble";
import { DataCard } from "@/components/ui/DataCard";
import { Sheet } from "@/components/ui/Sheet";
import { Orb } from "@/components/ui/Orb";
import { IconButton } from "@/components/ui/IconButton";
import * as Icons from "@/components/ui/icons";
import tray from "@/components/ui/Sheet.module.css";
import type { IsoDate } from "@/lib/date";
import {
  BUTTON,
  CHIP,
  COLOURS,
  CONTRAST,
  DECISIONS,
  LIMITS,
  RADII,
  SHEET,
  SHEET_STATES,
  TOTALS,
  TYPE,
  type Spec,
} from "./content";
import { forceStates } from "./forceStates";
import styles from "./StyleGuide.module.css";

/**
 * `/styleguide` — the design system, presented. Everything drawn here is a
 * real token or a real component; the words live in `content.ts`.
 */

/** every custom property on `:root` with a prefix, with its computed value */
function useTokens(prefix: string) {
  const [tokens, setTokens] = useState<[string, string][]>([]);
  useEffect(() => {
    const found = new Set<string>();
    const walk = (rules: CSSRuleList) => {
      for (const rule of Array.from(rules)) {
        if (rule instanceof CSSStyleRule && rule.selectorText === ":root") {
          for (const prop of Array.from(rule.style)) {
            if (prop.startsWith(prefix)) found.add(prop);
          }
        } else if ("cssRules" in rule) {
          walk((rule as CSSGroupingRule).cssRules);
        }
      }
    };
    for (const sheet of Array.from(document.styleSheets)) {
      try {
        walk(sheet.cssRules);
      } catch {
        /* a cross-origin sheet cannot be read, and has no tokens */
      }
    }
    const root = getComputedStyle(document.documentElement);
    setTokens([...found].map((n) => [n, root.getPropertyValue(n).trim()]));
  }, [prefix]);
  return tokens;
}

/** rem to the px a designer reads, at the default text size */
function px(value: string | undefined) {
  if (!value) return "";
  return value.endsWith("rem") ? `${Number.parseFloat(value) * 16}` : value;
}

function Section({
  id,
  title,
  lead,
  children,
}: {
  id: string;
  title: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <header className={styles.sectionHead}>
        <h2 id={id} className="t-h3">
          {title}
        </h2>
        <p className="t-body2">{lead}</p>
      </header>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}

type Force = "hover" | "pressed" | "focus";

/** One look of a component, drawn but not operable. */
function State({
  name,
  force,
  children,
}: {
  name: string;
  force?: Force;
  children: ReactNode;
}) {
  return (
    <li className={styles.state}>
      <div data-force={force} inert>
        {children}
      </div>
      <span className="t-label-sm">{name}</span>
    </li>
  );
}

function StateRow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.stateRow}>
      <h4 className="t-body3">{title}</h4>
      <ul className={styles.states}>{children}</ul>
    </div>
  );
}

function Guidance({ spec }: { spec: Spec }) {
  return (
    <div className={styles.pair}>
      <DataCard as="div" className={styles.tile}>
        <h4 className="t-h6">Use it when</h4>
        <ul className={`${styles.points} t-body3`}>
          {spec.use.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </DataCard>
      <DataCard as="div" className={styles.tile}>
        <h4 className="t-h6">Choose something else when</h4>
        <ul className={`${styles.points} t-body3`}>
          {spec.avoid.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </DataCard>
      <DataCard as="div" className={styles.tile}>
        <h4 className="t-h6">Options</h4>
        <dl className={`${styles.options} t-body3`}>
          {spec.options.map(([k, v]) => (
            <div key={k}>
              <dt>
                <code>{k}</code>
              </dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </DataCard>
      <DataCard as="div" className={styles.tile}>
        <h4 className="t-h6">Accessibility</h4>
        <ul className={`${styles.points} t-body3`}>
          {spec.access.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </DataCard>
    </div>
  );
}

function Tile({ title, children }: { title: string; children: ReactNode }) {
  return (
    <DataCard as="div" className={styles.tile}>
      <h3 className="t-h6">{title}</h3>
      {children}
    </DataCard>
  );
}

/** The sheet's own surface, held in the page instead of over it. */
function TrayStill({
  name,
  dismiss,
  children,
}: {
  name: string;
  dismiss: "label" | "corner";
  children: ReactNode;
}) {
  return (
    <li className={styles.state}>
      <div className={styles.stage} inert>
        <div className={`${tray.tray} ${styles.trayStill}`} data-dismiss={dismiss}>
          {dismiss === "corner" && (
            <CloseButton label="Close" className={tray.close} onClick={() => {}} />
          )}
          {children}
          {dismiss === "label" && (
            <button type="button" className={`${tray.dismiss} t-body3`}>
              Done
            </button>
          )}
        </div>
      </div>
      <span className="t-label-sm">{name}</span>
    </li>
  );
}

function ButtonSpec() {
  const looks = [
    ["Primary", "primary", "Continue"],
    ["Secondary", "secondary", "Retake"],
    ["Text", "text", "Not now"],
  ] as const;
  return (
    <>
      <DataCard as="div" className={styles.tile}>
        {looks.map(([title, variant, label]) => (
          <StateRow key={variant} title={title}>
            <State name="Rest">
              <Button variant={variant}>{label}</Button>
            </State>
            {variant !== "text" && (
              <State name="Hover" force="hover">
                <Button variant={variant}>{label}</Button>
              </State>
            )}
            <State name="Pressed" force="pressed">
              <Button variant={variant}>{label}</Button>
            </State>
            <State name="Keyboard focus" force="focus">
              <Button variant={variant}>{label}</Button>
            </State>
            <State name="Disabled">
              <Button variant={variant} disabled>
                {label}
              </Button>
            </State>
          </StateRow>
        ))}
        <div className={styles.live}>
          <p className="t-body3">Try it</p>
          <Button>Continue</Button>
        </div>
      </DataCard>
      <Guidance spec={BUTTON} />
    </>
  );
}

const noop = () => {};

function ChipSpec() {
  const [picked, setPicked] = useState<string[]>(["Sensitive"]);
  const toggle = (o: string) =>
    setPicked((prev) => (prev.includes(o) ? prev.filter((x) => x !== o) : [...prev, o]));
  return (
    <>
      <DataCard as="div" className={styles.tile}>
        <StateRow title="Answer">
          <State name="Rest">
            <Chip label="Sensitive" tone="teal" selected={false} onToggle={noop} />
          </State>
          <State name="Hover" force="hover">
            <Chip label="Sensitive" tone="teal" selected={false} onToggle={noop} />
          </State>
          <State name="Keyboard focus" force="focus">
            <Chip label="Sensitive" tone="teal" selected={false} onToggle={noop} />
          </State>
          <State name="Selected">
            <Chip label="Sensitive" tone="teal" selected onToggle={noop} />
          </State>
          <State name="Disabled">
            <Chip label="Sensitive" tone="teal" selected={false} disabled onToggle={noop} />
          </State>
        </StateRow>
        <StateRow title="Symptom picker, step 1">
          <State name="Rest">
            <Chip label="Redness" size="small" selected={false} onToggle={noop} />
          </State>
          <State name="Hover" force="hover">
            <Chip label="Redness" size="small" selected={false} onToggle={noop} />
          </State>
          <State name="Keyboard focus" force="focus">
            <Chip label="Redness" size="small" selected={false} onToggle={noop} />
          </State>
          <State name="Being edited">
            <Chip label="Redness" size="small" selected onToggle={noop} />
          </State>
          <State name="Chosen, set back">
            <Chip label="Redness" size="small" selected muted onToggle={noop} />
          </State>
        </StateRow>
        <div className={styles.live}>
          <p id="try-chips" className="t-body3">
            Try it
          </p>
          <div className={styles.chips} role="group" aria-labelledby="try-chips">
            {["Sensitive", "Acne-prone", "Redness-prone"].map((o) => (
              <Chip
                key={o}
                label={o}
                tone="teal"
                selected={picked.includes(o)}
                onToggle={() => toggle(o)}
              />
            ))}
          </div>
        </div>
      </DataCard>
      <Guidance spec={CHIP} />
    </>
  );
}

function SheetSpec() {
  const [open, setOpen] = useState<"label" | "corner" | null>(null);
  /* what the closing sheet keeps showing while it fades */
  const [shown, setShown] = useState<"label" | "corner">("label");
  const [more, setMore] = useState(false);
  const show = (kind: "label" | "corner") => {
    setShown(kind);
    setMore(false);
    setOpen(kind);
  };
  return (
    <>
      <DataCard as="div" className={styles.tile}>
        <ul className={styles.stills}>
          <TrayStill name="Closes with a label" dismiss="label">
            <p className="t-h4">Moisturizing Cream</p>
            <p className={`${styles.centred} t-body3`}>
              Its ingredients suit a sensitive skin profile.
            </p>
          </TrayStill>
          <TrayStill name="Closes with a corner ✕" dismiss="corner">
            <p className="t-h4">Add a product</p>
            <Button size="md">Search by name</Button>
          </TrayStill>
          <TrayStill name="Scrolls when it is taller than the screen" dismiss="label">
            <p className="t-h4">Ingredients</p>
            <p className={`${styles.centred} t-body3`}>
              Water, Glycerin, Cetearyl Alcohol, Cetyl Alcohol, Petrolatum, Ceramide NP,
              Ceramide AP, Ceramide EOP, Carbomer, Dimethicone, Sodium Hyaluronate,
              Cholesterol, Phenoxyethanol, Tocopherol, Phytosphingosine, Xanthan Gum,
              Disodium EDTA, Dipotassium Phosphate, Ethylhexylglycerin, Potassium Phosphate,
              Behentrimonium Methosulfate, Sodium Lauroyl Lactylate, Ceteareth-20,
              Caprylic/Capric Triglyceride
            </p>
          </TrayStill>
        </ul>
        <dl className={`${styles.options} t-body3`}>
          {SHEET_STATES.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.live}>
          <p className="t-body3">Try it</p>
          <div className={styles.row}>
            <Button variant="secondary" size="md" onClick={() => show("label")}>
              Open with a label
            </Button>
            <Button variant="secondary" size="md" onClick={() => show("corner")}>
              Open with a corner ✕
            </Button>
          </div>
        </div>
        <Sheet
          open={open !== null}
          onClose={() => setOpen(null)}
          title="Example sheet"
          dismiss={shown}
          contentKey={more ? "more" : "less"}
        >
          <p className="t-h4">Example sheet</p>
          <p className={`${styles.centred} t-body3`}>
            Close it with Escape, the page behind, or the visible exit.
          </p>
          {more && (
            <p className={`${styles.centred} t-body3`}>
              The sheet eased to its new height instead of jumping, and focus stayed inside.
            </p>
          )}
          <Button variant="secondary" size="md" onClick={() => setMore((m) => !m)}>
            {more ? "Show less" : "Show more"}
          </Button>
        </Sheet>
      </DataCard>
      <Guidance spec={SHEET} />
    </>
  );
}

function Kit() {
  const [radio, setRadio] = useState("1 to 4 weeks");
  const [checked, setChecked] = useState(true);
  const [date, setDate] = useState<IsoDate | undefined>();
  const [query, setQuery] = useState("");
  return (
    <div className={styles.pair}>
      <Tile title="Option rows">
        <RadioGroup className={styles.stack} aria-label="How long have you used it?">
          {["Less than a week", "1 to 4 weeks"].map((o) => (
            <OptionRow
              key={o}
              control="radio"
              label={o}
              selected={radio === o}
              onSelect={() => setRadio(o)}
            />
          ))}
        </RadioGroup>
        <OptionRow
          control="checkbox"
          label="Checkbox row"
          selected={checked}
          onSelect={() => setChecked((c) => !c)}
        />
      </Tile>
      <Tile title="Fields">
        <div className={styles.stack}>
          <TextField placeholder="Text field" aria-label="Text field" />
          <DateField value={date} onChange={setDate} />
          <SearchField value={query} onChange={setQuery} label="Search" />
        </div>
      </Tile>
      <Tile title="Round buttons">
        <div className={styles.row}>
          <IconButton label="Back, example" variant="outline">
            <Icons.ArrowLeftIcon />
          </IconButton>
          <IconButton label="Add, example">
            <Icons.PlusIcon />
          </IconButton>
          <IconButton label="Continue, example" variant="primary">
            <Icons.ArrowRightIcon />
          </IconButton>
          <IconButton label="Take a photo, unavailable example" disabled>
            <Icons.CameraIcon />
          </IconButton>
        </div>
      </Tile>
      <Tile title="Small buttons">
        <div className={styles.row}>
          <SmallButton label="Save & exit" />
          <SmallButton label="Update photo" arrow={false} icon={<Icons.CameraIcon />} />
          <SmallButton label="Disabled" arrow={false} disabled />
        </div>
      </Tile>
      <Tile title="Conversation">
        <div className={styles.stack}>
          <ChatBubble from="ai">How does your skin feel today?</ChatBubble>
          <ChatBubble from="user">A little tight around the nose.</ChatBubble>
        </div>
      </Tile>
      <Tile title="Tags">
        <div className={styles.chips}>
          <Tag>Neutral</Tag>
          <Tag variant="brand">Brand</Tag>
          <Tag variant="answer">Answer</Tag>
          <Tag variant="symptom">Symptom</Tag>
        </div>
      </Tile>
    </div>
  );
}

export function StyleGuide() {
  const spaces = useTokens("--space-");
  const radii = useTokens("--radius-");
  const colours = new Map(useTokens("--color-"));
  useEffect(() => forceStates(), []);

  return (
    <main className={styles.page}>
      <header className={styles.intro}>
        <Orb size="96px" />
        <h1 className="t-h3">LUX design system</h1>
        <p className={`${styles.lead} t-body2`}>
          LUX helps people work out which products may be linked to a skin reaction. They open
          it on a phone, often while their skin is uncomfortable, so the system has to stay
          calm, clear and honest.
        </p>
        <dl className={styles.totals}>
          {TOTALS.map(({ now, before, label }) => (
            <div key={label}>
              <dt className="t-body3">{label}</dt>
              <dd>
                <span className="t-metric2">{now}</span>
                <span className="t-label-sm">from {before}</span>
              </dd>
            </div>
          ))}
        </dl>
      </header>

      <Section
        id="principles"
        title="Principles"
        lead="Three ideas settle most arguments about a new screen."
      >
        <div className={styles.three}>
          <DataCard as="article" className={styles.tile}>
            <div className={styles.proof} inert>
              <Chip label="Slightly better" tone="teal" selected={false} onToggle={noop} />
            </div>
            <h3 className="t-h5">Calm, never clinical</h3>
            <p className="t-body3">
              Glass over a sage canvas, with no solid white and no cold grey. Changes ease in
              and out, and nothing bounces.
            </p>
          </DataCard>
          <DataCard as="article" className={styles.tile}>
            <div className={styles.proof} inert>
              <Button size="sm">Save</Button>
              <Tag variant="answer">Sensitive</Tag>
              <Tag variant="symptom">Redness</Tag>
            </div>
            <h3 className="t-h5">One colour, one job</h3>
            <p className="t-body3">
              Indigo is the action. Teal is an answer about someone's skin. Red is a symptom.
              Each is learned once.
            </p>
          </DataCard>
          <DataCard as="article" className={styles.tile}>
            <div className={styles.proof}>
              <p className="t-body2">“Possible contributor”</p>
            </div>
            <h3 className="t-h5">Say only what we know</h3>
            <p className="t-body3">
              LUX never diagnoses. The investigation gives its confidence as a word, not a
              percentage.
            </p>
          </DataCard>
        </div>
      </Section>

      <Section
        id="colour"
        title="Colour"
        lead="Colours are named for what they mean, not for how they look."
      >
        {COLOURS.map(({ group, note, roles }) => (
          <div key={group} className={styles.group}>
            <div className={styles.groupHead}>
              <h3 className="t-h6">{group}</h3>
              <p className="t-body3">{note}</p>
            </div>
            <ul className={styles.swatches}>
              {roles.map(({ name, token, use }) => (
                <li key={token}>
                  <span className={styles.swatch} style={{ background: `var(${token})` }} />
                  <span className="t-h6">{name}</span>
                  <span className="t-body3">{use}</span>
                  <span className={`${styles.token} t-label-sm`}>
                    <span>{token}</span>
                    {colours.get(token)?.startsWith("#") && <span>{colours.get(token)}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section
        id="type"
        title="Type"
        lead="Manrope for titles, Figtree for everything else. A screen picks a style and never sets a size."
      >
        <ul className={styles.type}>
          {TYPE.map(({ role, sample, spec, use }) => (
            <li key={role}>
              <span className={role}>{sample}</span>
              <span className={styles.typeSpec}>
                <span className="t-body3">{use}</span>
                <span className="t-label-sm">
                  {role}, {spec}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="space"
        title="Space and corners"
        lead="Spacing has eight steps, and three roles that name the gaps every screen repeats. A box inside a box takes a smaller corner."
      >
        <div className={styles.pair}>
          <Tile title="Spacing">
            <ul className={styles.scale}>
              {spaces.map(([name, v]) => (
                <li key={name}>
                  <span className={styles.bar} style={{ width: `var(${name})` }} />
                  <span className="t-label-sm">
                    {name.replace("--space-", "")} {px(v)}
                  </span>
                </li>
              ))}
            </ul>
          </Tile>
          <Tile title="Corners">
            <ul className={styles.radii}>
              {RADII.map(({ token, use }) => (
                <li key={token}>
                  <span className={styles.radius} style={{ borderRadius: `var(${token})` }} />
                  <span className={styles.radiusText}>
                    <span className="t-body3">{use}</span>
                    <span className="t-label-sm">
                      {token.replace("--radius-", "")}{" "}
                      {token.endsWith("full") ? "" : px(radii.find(([n]) => n === token)?.[1])}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Tile>
        </div>
      </Section>

      <Section
        id="button"
        title="Button"
        lead="Starts something or moves on. A screen has one primary button, so the next step is never in doubt."
      >
        <ButtonSpec />
      </Section>

      <Section
        id="chip"
        title="Chip"
        lead="Answers a question in one tap, with no typing. Most of the investigation is chips."
      >
        <ChipSpec />
      </Section>

      <Section
        id="sheet"
        title="Sheet"
        lead="Holds a short task over the page, so nobody loses their place."
      >
        <SheetSpec />
      </Section>

      <Section id="kit" title="The rest of the kit" lead="The same rules, smaller parts.">
        <Kit />
        <Tile title="Icons">
          <ul className={styles.icons}>
            {Object.entries(Icons)
              .filter(([, v]) => typeof v === "function")
              .map(([name, Icon]) => {
                const Glyph = Icon as (p: { className?: string }) => ReactNode;
                return (
                  <li key={name}>
                    <Glyph />
                    <span className="t-label-sm">{name.replace(/Icon$/, "")}</span>
                  </li>
                );
              })}
          </ul>
        </Tile>
      </Section>

      <Section
        id="accessibility"
        title="Accessibility"
        lead="Glass fools automatic checkers, so contrast is measured on the pixels people see."
      >
        <div className={styles.pair}>
          <Tile title="Contrast, lowest measured">
            <dl className={`${styles.contrast} t-body3`}>
              {CONTRAST.map(({ pair, ratio }) => (
                <div key={pair}>
                  <dt>{pair}</dt>
                  <dd>{ratio} : 1</dd>
                </div>
              ))}
            </dl>
            <p className="t-label-sm">Small text needs 4.5 : 1 to meet WCAG AA.</p>
          </Tile>
          <Tile title="Built in">
            <ul className={`${styles.points} t-body3`}>
              <li>Every control shows a 2px focus ring when reached by keyboard.</li>
              <li>Sizes and gaps are in rem, so the layout follows the reader's text size.</li>
              <li>With reduced motion on, movement stops and the content stays.</li>
              <li>With reduced transparency on, glass turns solid.</li>
              <li>A status colour always comes with its word.</li>
            </ul>
          </Tile>
        </div>
        <Tile title="Touch, and its limits">
          <ul className={`${styles.points} t-body3`}>
            {LIMITS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Tile>
      </Section>

      <Section
        id="decisions"
        title="Decisions"
        lead="What changed, why, and what it cost."
      >
        <ol className={styles.decisions}>
          {DECISIONS.map(({ date, title, why, cost }) => (
            <DataCard as="li" key={title} className={styles.tile}>
              <p className="t-label-sm">{date}</p>
              <h3 className="t-h6">{title}</h3>
              <p className="t-body3">{why}</p>
              <p className="t-body3">
                <strong>The cost.</strong> {cost}
              </p>
            </DataCard>
          ))}
        </ol>
      </Section>
    </main>
  );
}
