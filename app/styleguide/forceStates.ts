/**
 * Shows a control's hover, pressed and focus looks without a pointer.
 *
 * Every rule that uses `:hover`, `:active` or `:focus-visible` is copied next
 * to its original, with the state read from `data-force` on a parent instead.
 * The specimens draw the component's own CSS, so they cannot drift from it.
 */

const STATES = [
  [":hover", "hover"],
  [":active", "pressed"],
  [":focus-visible", "focus"],
] as const;

/** splits a selector list on its top-level commas, not those inside `:is()` */
function splitList(selector: string) {
  const parts: string[] = [];
  let depth = 0;
  let from = 0;
  for (let i = 0; i < selector.length; i++) {
    if (selector[i] === "(") depth++;
    else if (selector[i] === ")") depth--;
    else if (selector[i] === "," && depth === 0) {
      parts.push(selector.slice(from, i));
      from = i + 1;
    }
  }
  return [...parts, selector.slice(from)].map((p) => p.trim());
}

function forced(selector: string) {
  const out: string[] = [];
  for (const part of splitList(selector)) {
    for (const [pseudo, name] of STATES) {
      if (!part.includes(pseudo)) continue;
      const rest = part.replaceAll(pseudo, "");
      out.push(
        `[data-force="${name}"] ${rest === "" ? ":is(a, button, input)" : rest}`,
      );
    }
  }
  return out.join(", ");
}

type RuleHolder = CSSStyleSheet | CSSGroupingRule;

function walk(holder: RuleHolder) {
  for (let i = holder.cssRules.length - 1; i >= 0; i--) {
    const rule = holder.cssRules[i];
    if (rule instanceof CSSStyleRule) {
      const selector = forced(rule.selectorText);
      if (selector) holder.insertRule(`${selector} { ${rule.style.cssText} }`, i + 1);
    } else if (rule instanceof CSSMediaRule) {
      /* the touch resets undo hover, which is what a specimen has to show */
      if (!rule.conditionText.includes("hover: none")) walk(rule);
    } else if (rule instanceof CSSGroupingRule) {
      walk(rule);
    }
  }
}

const done = new WeakSet<CSSStyleSheet>();

export function forceStates() {
  for (const sheet of Array.from(document.styleSheets)) {
    if (done.has(sheet)) continue;
    done.add(sheet);
    try {
      walk(sheet);
    } catch {
      /* a cross-origin sheet cannot be read, and holds none of our rules */
    }
  }
}
