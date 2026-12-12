"use client";

/* ============================================================
   NAWY — chapter 2, the Sahel Map (boards 05b to 05g).
   ============================================================ */

import { At, Board, CountUp, Fig, Header, Phone, asset, type Heading, seq, Loop } from "./kit";
import { Ico, u } from "./parts";

/* ---------- 05b · The coast ---------- */
export type D05b = { eyebrow: string; heading: Heading; lead: string; facts: { value: string; label: string }[] };
export const d05b: D05b = {
  eyebrow: "Chapter 2 · Sahel Map",
  heading: ["A coast nobody had driven.", "Homes nobody had seen."],
  lead: "In February 2024 Egypt signed a deal to develop Ras El Hekma on the North Coast. Developers launched off-plan compounds faster than buyers could judge them, and lists and filters could not help someone who thinks in places.",
  facts: [
    { value: "$35bn", label: "Ras El Hekma deal, Feb 2024" },
    { value: "170M m²", label: "Of coast opened for compounds" },
    { value: "500 km", label: "Of coastline buyers never drove" },
  ],
};
export function B05b({ d }: { d: D05b }) {
  return (
    <Board h={1400} bg="var(--nb-strong)" label={d.eyebrow}>
      <div className="nb-layer" aria-hidden="true">
        <Loop src={asset("05b-aerial-loop.mp4")} poster={asset("05b-photo-aerial.webp")} />
        <div className="nb-layer nb-ov-left-deep" />
        <div className="nb-layer nb-ov-top" />
      </div>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} tone="dark" headingW={1080} headingClass="nb-track-none" leadClass="nb-muted" />
      <Fig x={1142} y={410} fw={621} fh={1098} i={3} className="nb-fig--bleed">
        <At x={60.93} y={26.168} w={500} rise={false} className="nb-shadow-deep">
          <div style={{ transform: "rotate(6.82deg)" }}><Phone src={asset("05b-phone-screen.webp")} alt="The Sahel Map in the app" /></div>
        </At>
      </Fig>
      <At x={120} y={1080} w={1000} h={190} i={4} className="nb-glass nb-glass--dark nb-facts">
        {d.facts.map((f, i) => (
          <div key={i} className="nb-facts__item" style={{ insetInlineStart: u(39 + i * 320) }}>
            <p className={`fs-48 nb-medium nb-lh-n nb-nowrap nb-m-title ${i === 0 ? "nb-teal" : "nb-white"}`}><CountUp value={f.value} /></p>
            <p className="fs-17 nb-mist nb-lh-14 nb-m-small" style={{ marginTop: u(4), width: u(250) }}>{f.label}</p>
          </div>
        ))}
        <div className="nb-facts__rule" style={{ insetInlineStart: u(329) }} />
        <div className="nb-facts__rule" style={{ insetInlineStart: u(649) }} />
      </At>
    </Board>
  );
}

/* ---------- 05c · Trust ---------- */
export type D05c = { eyebrow: string; heading: Heading; lead: string; cards: { title: string; body: string }[] };
export const d05c: D05c = {
  eyebrow: "Research",
  heading: ["The barrier was not choice.", "It was trust."],
  lead: "Two sources: the sales team, on the phone with these buyers every day, and five customer interviews. What does someone ask before paying millions for a unit by the sea that does not exist yet?",
  cards: [
    { title: "Nothing to inspect", body: "Off-plan means no building, no finish and no view to stand in." },
    { title: "Places, not filters", body: "Buyers could not describe a summer home in bedrooms and price." },
    { title: "Distance as proof", body: "“How far is it from the compound my friend bought in?”" },
  ],
};
const ICONS_05c = [
  { src: "05c-icon-1.svg", group: "8.33%", inner: "-3.86%" },
  { src: "05c-icon-2.svg", group: "8.33% 16.67%", inner: "-3.86% -4.82%" },
  { src: "05c-icon-3.svg", group: "8.33% 8.31% 8.31% 8.33%", inner: "-3.86%" },
];
export function B05c({ d }: { d: D05c }) {
  return (
    <Board h={1300} bg="var(--nb-tint)" label={d.eyebrow}>
      <div className="nb-layer" aria-hidden="true">
        <Loop src={asset("05c-trust-loop.mp4")} poster={asset("05c-photo-trust.webp")} />
        <div className="nb-layer nb-ov-top-light" />
        <div className="nb-layer nb-mob nb-ov-scrim-light" />
        <div className="nb-layer nb-ov-bottom" />
      </div>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} headingW={1080} headingClass="nb-track-none" />
      {d.cards.map((c, i) => (
        <At key={i} x={120 + i * 570} y={990} w={540} h={250} i={3 + i} className="nb-glass nb-glass--frost nb-tile">
          <div className="nb-icon-tile nb-icon-tile--sm" style={seq(3 + i)}><Ico box={28} {...ICONS_05c[i]} /></div>
          <p className="fs-30 nb-medium nb-navy nb-lh-115 nb-m-title" style={{ marginTop: u(20) }}>{c.title}</p>
          <p className="fs-18 nb-grey nb-lh-15 nb-m-body" style={{ marginTop: u(15) }}>{c.body}</p>
        </At>
      ))}
    </Board>
  );
}

/* ---------- 05c2 · Scene: owner on the coast ---------- */
export type D05c2 = { eyebrow: string; heading: Heading; lead: string; stat: string; statLabel: string };
export const d05c2: D05c2 = {
  eyebrow: "Sahel Map",
  heading: ["Read the coast", "from the beach."],
  lead: "Every compound on the North Coast sits on the real satellite map, so a buyer can judge a place before ever driving there.",
  stat: "54+",
  statLabel: "compounds with live inventory",
};
export function B05c2({ d }: { d: D05c2 }) {
  return (
    <Board h={1200} bg="var(--nb-strong)" label={d.eyebrow}>
      <div className="nb-layer" aria-hidden="true">
        <Loop src={asset("05c2-owner-loop.mp4")} poster={asset("05c2-photo-owner.webp")} />
        <div className="nb-layer nb-ov-right" />
      </div>
      <At x={120} y={265} w={640} h={560} i={0} className="nb-slab nb-slab--blue">
        <p className="nb-eyebrow nb-teal nb-m-small">{d.eyebrow}</p>
        <h2 className="nb-display fs-56 nb-white nb-m-display" style={{ marginTop: u(13), width: u(540), letterSpacing: "normal" }}>
          <span>{d.heading[0]}</span><span>{d.heading[1]}</span>
        </h2>
        <p className="fs-21 nb-tint2 nb-lh-16 nb-m-body" style={{ marginTop: u(70.8), width: u(520) }}>{d.lead}</p>
      </At>
      <At x={120} y={865} w={360} h={110} i={1} className="nb-glass nb-glass--dark nb-stat-chip">
        <p className="fs-36 nb-medium nb-white nb-lh-n nb-m-title"><CountUp value={d.stat} /></p>
        <p className="fs-16 nb-mist nb-lh-n nb-nowrap nb-m-small">{d.statLabel}</p>
      </At>
    </Board>
  );
}

/* ---------- 05d · The map ---------- */
export type D05d = { eyebrow: string; heading: Heading; lead: string; captions: [string, string, string] };
export const d05d: D05d = {
  eyebrow: "The map",
  heading: ["Not a view toggle.", "The map is the product."],
  lead: "Compounds sit on satellite imagery of the real coast, grouped by density so the whole coast reads at a glance. Picking one draws its real boundary and opens prices, the payment plan and inventory. Calling sales never leaves the map.",
  captions: ["One compound, picked on the coast", "The real boundary on the coast", "Prices, plan and a call"],
};
export function B05d({ d }: { d: D05d }) {
  const phones = [
    { x: 0, y: 130, w: 380, src: "05d-screen-a.webp", cx: 190, cy: 960.3, cw: 460 },
    { x: 550, y: 0, w: 460, src: "05d-screen-b.webp", cx: 780, cy: 997.52, cw: 540 },
    { x: 1180, y: 130, w: 380, src: "05d-screen-c.webp", cx: 1370, cy: 960.3, cw: 460 },
  ];
  return (
    <Board h={1580} bg="var(--nb-strong)" label={d.eyebrow}>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} tone="dark" headingW={1080} headingClass="nb-track-none" leadClass="nb-muted" />
      <Fig x={180} y={470} fw={1560} fh={1032} i={3}>
        {phones.map((p, i) => (
          <At key={i} x={p.x} y={p.y} w={p.w} i={i} className="nb-shadow-deep">
            <Phone src={asset(p.src)} alt={d.captions[i]} />
          </At>
        ))}
        {phones.map((p, i) => (
          <At key={`c${i}`} x={p.cx - p.cw / 2} y={p.cy} w={p.cw} as="p" i={i + 1}
              className="fs-22 nb-medium nb-white nb-center nb-lh-n">{d.captions[i]}</At>
        ))}
      </Fig>
    </Board>
  );
}

/* ---------- 05e · Masterplan ---------- */
export type D05e = { eyebrow: string; heading: Heading; lead: string; cards: { title: string; body: string }[] };
export const d05e: D05e = {
  eyebrow: "Masterplans on the coast",
  heading: ["When nothing is built,", "the masterplan is the product."],
  lead: "Each compound's masterplan sits on its true spot on the satellite map, with the lagoons, the beach and how it meets the coast. Guide mode marks unit types on the plan, so a buyer looking for a chalet sees where the chalets are.",
  cards: [
    { title: "On the real coast", body: "The plan sits on its true spot on the satellite map, not in a PDF." },
    { title: "Guide mode", body: "Villas, chalets and twinhouses are marked right on the plan." },
  ],
};
export function B05e({ d }: { d: D05e }) {
  return (
    <Board h={1400} bg="var(--nb-tint)" label={d.eyebrow}>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} headingW={1080} headingClass="nb-track-none" />
      <Fig x={120} y={400} fw={1280} fh={983} i={3}>
        <At x={0} y={40} w={1000} h={820} rise={false} className="nb-photo">
          <img className="nb-img" src={asset("05e-photo-masterplan.webp")} alt="A compound masterplan model" />
        </At>
        <At x={810} y={0} w={470} rise={false} className="nb-shadow-deep">
          <Phone src={asset("05e-screen.webp")} alt="Guide mode on the masterplan" />
        </At>
      </Fig>
      {d.cards.map((c, i) => (
        <At key={i} x={1460} y={560 + i * 250} w={380} h={220} i={4 + i} className="nb-glass nb-glass--frost nb-glass--deep nb-tile nb-tile--plain">
          <p className="fs-28 nb-medium nb-navy nb-lh-115 nb-m-title">{c.title}</p>
          <p className="fs-18 nb-grey nb-lh-15 nb-m-body" style={{ marginTop: u(20) }}>{c.body}</p>
        </At>
      ))}
    </Board>
  );
}

/* ---------- 05f · Distance ---------- */
export type D05f = {
  eyebrow: string; heading: Heading; lead: string;
  big: string; pair: string; pairText: string;
  from: string; to: string; tag: string;
};
export const d05f: D05f = {
  eyebrow: "Distance between compounds",
  heading: ["How far is it?", "Two taps, not a sales call."],
  lead: "Buyers anchor a new place to one they already know. So any two compounds can be picked to get the real distance between them, a question that used to need a call with sales.",
  big: "4 KM",
  pair: "Hacienda Red to Bianchi Ilios",
  pairText: "Two compounds a buyer might compare, measured on the map instead of on the phone with sales.",
  from: "Hacienda Red", to: "Bianchi Ilios", tag: "Two taps on the map",
};
export function B05f({ d }: { d: D05f }) {
  return (
    <Board h={1300} bg="var(--nb-strong)" label={d.eyebrow}>
      <div className="nb-layer" aria-hidden="true">
        <div className="nb-layer nb-road"><img className="nb-img" src={asset("05f-photo-road.webp")} alt="" /></div>
        <div className="nb-layer nb-ov-left" />
        <div className="nb-layer nb-ov-top" />
        <div className="nb-layer nb-mob nb-ov-scrim-dark" />
      </div>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} tone="dark" headingW={1080} headingClass="nb-track-none" leadClass="nb-muted" />
      <At x={110} y={470} as="p" i={3} className="fs-300 nb-medium nb-teal nb-lh-1 nb-nowrap nb-m-giant">
        <CountUp value={d.big} />
      </At>
      <At x={120} y={800} as="p" i={4} className="fs-30 nb-medium nb-white nb-lh-n nb-nowrap nb-m-title">{d.pair}</At>
      <At x={120} y={860} w={620} as="p" i={5} className="fs-20 nb-muted nb-lh-16 nb-m-body">{d.pairText}</At>
      <Fig x={860} y={398} fw={946} fh={992} i={3} className="nb-fig--bleed">
        <At x={452.976} y={14.783} w={460} rise={false} className="nb-shadow-deep">
          <div style={{ transform: "rotate(-4deg)" }}><Phone src={asset("05f-screen.webp")} alt="Distance between two compounds on the map" /></div>
        </At>
        <At x={0} y={482} w={480} h={170} i={2} className="nb-glass nb-glass--night">
          <span className="nb-wipe" style={{ ...seq(5), position: "absolute", left: u(43), top: u(56), width: u(260), height: u(2), display: "block" }}><img className="nb-img" src={asset("05f-line.svg")} alt="" /></span>
          <img className="nb-pop" src={asset("05f-dot-a.svg")} alt="" style={{ ...seq(3), position: "absolute", left: u(27), top: u(49), width: u(16), height: u(16) }} />
          <img className="nb-pop" src={asset("05f-dot-b.svg")} alt="" style={{ ...seq(12), position: "absolute", left: u(303), top: u(49), width: u(16), height: u(16) }} />
          <p className="fs-16 nb-muted nb-lh-n nb-nowrap" style={{ position: "absolute", left: u(23), top: u(83) }}>{d.from}</p>
          <p className="fs-16 nb-muted nb-lh-n nb-nowrap" style={{ position: "absolute", left: u(249), top: u(83) }}>{d.to}</p>
          <p className="fs-40 nb-medium nb-white nb-lh-n nb-nowrap" style={{ position: "absolute", left: u(349), top: u(33) }}>{d.big}</p>
          <p className="fs-16 nb-medium nb-teal nb-lh-n nb-nowrap" style={{ position: "absolute", left: u(23), top: u(123) }}>{d.tag}</p>
        </At>
      </Fig>
    </Board>
  );
}

/* ---------- 05g · Sahel outcome ---------- */
export type D05g = { eyebrow: string; heading: Heading; lead: string; cards: { title: string; body: string }[] };
export const d05g: D05g = {
  eyebrow: "Sahel Map · Outcome",
  heading: ["Adopted and extended.", "Still running two years later."],
  lead: "Company context, not my claim: Nawy closed 2024 above $1.4bn GMV and reached profitability, the year the map shipped. I do not credit that growth to one feature.",
  cards: [
    { title: "All of Egypt", body: "The map model now covers the whole country." },
    { title: "Home screen", body: "Still a main way into the app, right on the home screen." },
    { title: "54+ compounds", body: "Mapped with live inventory along the North Coast." },
  ],
};
const ICONS_05g = [
  { src: "05g-icon-1.svg", group: "8.33%", inner: "-3.86%" },
  { src: "05g-icon-2.svg", group: "8.34% 12.5% 12.5% 12.5%", inner: "-4.06% -4.29%" },
  { src: "05g-icon-3.svg", group: "8.33% 16.67%", inner: "-3.86% -4.82%" },
];
export function B05g({ d }: { d: D05g }) {
  return (
    <Board h={1250} bg="var(--nb-tint)" label={d.eyebrow}>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} headingW={1080} headingClass="nb-track-none" />
      {d.cards.map((c, i) => (
        <At key={i} x={120 + i * 400} y={540} w={370} h={300} i={3 + i} className="nb-glass nb-glass--frost nb-glass--soft nb-tile">
          <div className="nb-icon-tile nb-icon-tile--sm" style={seq(3 + i)}><Ico box={28} {...ICONS_05g[i]} /></div>
          <p className="fs-30 nb-medium nb-navy nb-lh-115 nb-m-title" style={{ marginTop: u(20) }}>{c.title}</p>
          <p className="fs-18 nb-grey nb-lh-15 nb-m-body" style={{ marginTop: u(15) }}>{c.body}</p>
        </At>
      ))}
      <Fig x={1380} y={420} fw={460} fh={962} i={5} className="nb-fig--bleed">
        <At x={0} y={0} w={460} rise={false} className="nb-shadow-deep"><Phone src={asset("02c-phone-app.webp")} alt="The map on the app's home screen" /></At>
      </Fig>
    </Board>
  );
}
