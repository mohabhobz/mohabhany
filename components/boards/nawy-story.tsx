"use client";

/* ============================================================
   NAWY — the reasoning boards. The Figma boards show the product;
   these carry the research, the decisions and the reflection from
   the three earlier case studies, in the same type, grid and colours
   so they read as part of one document.
   ============================================================ */

import { At, Board, CountUp, Header, type Heading } from "./kit";
import { u } from "./parts";

type Tone = "page" | "tint" | "navy";
const BG: Record<Tone, string> = { page: "var(--nb-page)", tint: "var(--nb-tint)", navy: "var(--nb-strong)" };

/* ---------- A quote that changed the structure ---------- */
export type DQuote = {
  eyebrow: string; heading: Heading; lead: string;
  quote: string; attribution: string;
  points: { title: string; body: string }[];
  tone?: Tone;
};
export function BQuote({ d }: { d: DQuote }) {
  const dark = d.tone === "navy";
  const rows = d.points.length;
  return (
    <Board h={rows ? 1100 : 760} bg={BG[d.tone ?? "page"]} label={d.eyebrow}>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} tone={dark ? "dark" : "light"} leadClass={dark ? "nb-muted" : ""} />
      <At x={120} y={440} w={1400} as="p" i={3}
          className={`fs-56 nb-medium nb-lh-115 nb-m-display ${dark ? "nb-white" : "nb-navy"}`}>
        <span className={dark ? "nb-teal" : "nb-blue"}>&ldquo;</span>{d.quote}<span className={dark ? "nb-teal" : "nb-blue"}>&rdquo;</span>
      </At>
      <At x={120} y={620} as="p" i={4} className={`fs-20 nb-lh-n nb-m-small ${dark ? "nb-muted" : "nb-grey"}`}>{d.attribution}</At>
      {d.points.map((p, i) => (
        <At key={i} x={120 + i * 570} y={740} w={540} h={260} i={5 + i} className={dark ? "nb-story-card nb-story-card--dark" : "nb-story-card"}>
          <p className={`fs-18 nb-medium nb-lh-n nb-m-small ${dark ? "nb-teal" : "nb-blue"}`}>{String(i + 1).padStart(2, "0")}</p>
          <p className={`fs-28 nb-medium nb-lh-115 nb-m-title ${dark ? "nb-white" : "nb-navy"}`} style={{ marginTop: u(18) }}>{p.title}</p>
          <p className={`fs-18 nb-lh-16 nb-m-body ${dark ? "nb-on-dark-body" : "nb-grey"}`} style={{ marginTop: u(12) }}>{p.body}</p>
        </At>
      ))}
    </Board>
  );
}

/* ---------- Two options, one chosen ---------- */
export type DCompare = {
  eyebrow: string; heading: Heading; lead: string;
  options: { label: string; title: string; lines: string[]; body: string }[];
  /** Index of the option that shipped. */
  chosen: number;
  stats?: { label: string; from: string; to: string }[];
  tone?: Tone;
};
export function BCompare({ d }: { d: DCompare }) {
  const h = d.stats?.length ? 1200 : 960;
  return (
    <Board h={h} bg={BG[d.tone ?? "page"]} label={d.eyebrow}>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} />
      {d.options.map((o, i) => {
        const on = i === d.chosen;
        return (
          <At key={i} x={120 + i * 850} y={460} w={830} h={380} i={3 + i}
              className={`nb-option ${on ? "nb-option--on" : ""}`}>
            <p className={`fs-18 nb-medium nb-lh-n nb-m-small ${on ? "nb-teal" : "nb-muted"}`}>{o.label}</p>
            <p className={`fs-40 nb-medium nb-lh-115 nb-m-title ${on ? "nb-white" : "nb-navy"}`} style={{ marginTop: u(20) }}>{o.title}</p>
            {o.lines.map((l, k) => (
              <p key={k} className={`fs-24 nb-medium nb-lh-14 nb-m-body ${on ? "nb-teal" : "nb-ink"}`} style={{ marginTop: u(k ? 4 : 16) }}>{l}</p>
            ))}
            <p className={`fs-20 nb-lh-16 nb-m-body nb-option__body ${on ? "nb-on-dark-body" : "nb-grey"}`}>{o.body}</p>
          </At>
        );
      })}
      {d.stats?.map((s, i) => (
        <At key={i} x={120 + i * 850} y={920} w={830} h={200} i={5 + i} className="nb-shift">
          <p className="fs-20 nb-medium nb-grey nb-lh-n nb-m-small">{s.label}</p>
          <p className="nb-shift__row nb-m-stat">
            <span className="fs-96 nb-light nb-muted nb-lh-n">{s.from}</span>
            <span className="fs-40 nb-light nb-muted nb-lh-n" aria-hidden="true">&rarr;</span>
            <span className="fs-96 nb-medium nb-blue nb-lh-n"><CountUp value={s.to} /></span>
          </p>
        </At>
      ))}
    </Board>
  );
}

/* ---------- Numbered points ---------- */
export type DPoints = {
  eyebrow: string; heading: Heading; lead: string;
  points: { title: string; body: string }[];
  tone?: Tone;
};
export function BPoints({ d }: { d: DPoints }) {
  const dark = d.tone === "navy";
  const rows = Math.ceil(d.points.length / 3);
  return (
    <Board h={440 + rows * 290 + 90} bg={BG[d.tone ?? "page"]} label={d.eyebrow}>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} tone={dark ? "dark" : "light"} leadClass={dark ? "nb-muted" : ""} />
      {d.points.map((p, i) => (
        <At key={i} x={120 + (i % 3) * 570} y={440 + Math.floor(i / 3) * 290} w={540} h={260} i={3 + i}
            className={dark ? "nb-story-card nb-story-card--dark" : "nb-story-card"}>
          <p className={`fs-18 nb-medium nb-lh-n nb-m-small ${dark ? "nb-teal" : "nb-blue"}`}>{String(i + 1).padStart(2, "0")}</p>
          <p className={`fs-28 nb-medium nb-lh-115 nb-m-title ${dark ? "nb-white" : "nb-navy"}`} style={{ marginTop: u(18) }}>{p.title}</p>
          <p className={`fs-18 nb-lh-16 nb-m-body ${dark ? "nb-on-dark-body" : "nb-grey"}`} style={{ marginTop: u(12) }}>{p.body}</p>
        </At>
      ))}
    </Board>
  );
}

/* ---------- Defaults, from the three earlier case studies ---------- */
export const dResearch: DQuote = {
  eyebrow: "Research",
  heading: ["Buyers search by unit.", "The product asked for a compound."],
  lead: "I interviewed buyers on how they actually look for a home. The answer was the same every time, and it went against the structure the product was built on.",
  quote: "I want a 3-bedroom apartment in a compound like SODIC.",
  attribution: "The pattern across the interviews",
  points: [
    { title: "The compound is a filter", body: "For a buyer, the compound is a detail of the unit, not the way in." },
    { title: "Built around the sales call", body: "Results followed the sales script: “Which compound are you interested in?”" },
    { title: "No unit, no reason to stay", body: "Buyers picked a compound and hoped the right unit was inside. When it wasn’t, they left." },
  ],
  tone: "page",
};

export const dDecision: DCompare = {
  eyebrow: "The decision",
  heading: ["Two structures on the table.", "I argued for the unit."],
  lead: "I brought the interviews and the drop-off number, not an opinion. Compounds stayed one tap away behind the switch, so the change added to how sales worked instead of replacing it.",
  options: [
    { label: "Option A", title: "Keep compound-first", lines: [],
      body: "It matches the sales script, needs no data changes and nobody has to be convinced. But buyers still have to name a compound before they see a single unit." },
    { label: "Shipped", title: "Lead with the unit", lines: [],
      body: "The card shows the unit, its type, size and key details, with the compound beside it as context. Results were rebuilt around units, and a switch keeps the compound view." },
  ],
  chosen: 1,
  stats: [
    { label: "Drop-off on search results", from: "58%", to: "13%" },
    { label: "Conversion", from: "1%", to: "3.5%" },
  ],
  tone: "page",
};

export const dPrice: DCompare = {
  eyebrow: "Price and filters",
  heading: ["Nobody pays the full price at once.", "So the card stopped leading with it."],
  lead: "Developers sell on payment plans. A price in the millions made buyers leave before they saw what they would actually pay each month, so the card now opens on the plan.",
  options: [
    { label: "Before", title: "Starts at EGP 9M", lines: [],
      body: "One number in the millions, shown first. Buyers left before they understood nobody pays it at once." },
    { label: "After", title: "Down payment from EGP 150K", lines: ["Instalments up to 12 years", "or from EGP 20K / month"],
      body: "Tapping the card opens the payment plan. Leads from buyers who search by budget were then qualified in the CRM." },
  ],
  chosen: 1,
  tone: "tint",
};

export const dFilters: DPoints = {
  eyebrow: "Filters",
  heading: ["From “EGP 20K a month”", "to a shortlist, without asking anyone."],
  lead: "Every request had added another filter, and the ones that decide a purchase were lost among the rest. I reordered them around the decisions buyers actually make.",
  points: [
    { title: "Payment plan first", body: "Payment plans and instalment years became main filters, not footnotes." },
    { title: "Type and finishing", body: "Property type and finishing were expanded, because buyers really filter on both." },
    { title: "Reset one at a time", body: "Each filter group resets on its own, so changing one thing never means starting over." },
  ],
  tone: "tint",
};

export const dApp: DPoints = {
  eyebrow: "Why an app",
  heading: ["Installing is a signal.", "App users were the best leads."],
  lead: "A web visitor can scroll once and leave. Installing an app costs the buyer a decision, so someone who installs and keeps searching is buying, not browsing. Version one did five things and nothing outside them.",
  points: [
    { title: "Search entry point", body: "The way in, not a feature hidden in a tab." },
    { title: "Compounds and properties", body: "Listing pages for both, to explore and to search." },
    { title: "Unit page", body: "Where the decision actually happens." },
    { title: "Compound page", body: "The context around the unit." },
    { title: "Developers", body: "Only in the app. Buyers say “something by SODIC”, so the developer became a way in." },
    { title: "The team", body: "The web team plus one Flutter developer. Product grew from one PM to two, and I ran grooming with the developers." },
  ],
  tone: "navy",
};

export const dReflection: DPoints = {
  eyebrow: "Reflection",
  heading: ["Fix the mental model,", "and the number follows."],
  lead: "The biggest moves came from the product describing the world one way while buyers lived in another. Evidence moved stakeholders faster than taste.",
  points: [
    { title: "Evidence, not taste", body: "Bring stakeholders the research and a solution that keeps how they work, instead of overriding it." },
    { title: "Sequence the v1", body: "Scoping the app to five things was right. Building listings before search left us two weeks with no front door." },
    { title: "Five interviews", body: "Enough to act on, not enough to be certain. I would test the masterplan overlay before the biggest build." },
  ],
  tone: "page",
};
