"use client";

/* ============================================================
   NAWY — flow, visual language, outcome (boards 06 to 09).
   ============================================================ */

import { motion } from "motion/react";
import { useRef } from "react";
import { At, Board, CountUp, Fig, Header, Phone, asset, Img, pos, useReduced, useSeen, type Heading, seq } from "./kit";
import { u } from "./parts";
import { BOARD, DURATION, EASE_OUT } from "@/lib/motion";

/* ---------- 06 · User flow ---------- */
type Pill = { label: string; x: number; y: number; tone: "main" | "sub" | "teal" };
export type D06 = { eyebrow: string; heading: Heading; lead: string; pills: Pill[] };
export const d06: D06 = {
  eyebrow: "User flow",
  heading: ["From an ad to a sales call.", "One switch in the middle."],
  lead: "Buyers come from a campaign or a Google search, search by area, compound or developer, then pick compounds or properties. Every path ends in a call or a WhatsApp chat that lands in the CRM for a sales agent.",
  pills: [
    { label: "Campaign or Google search", x: 120, y: 565.5, tone: "main" },
    { label: "Mobile website", x: 565, y: 565.5, tone: "main" },
    { label: "Area", x: 636.5, y: 394.5, tone: "sub" },
    { label: "Compound name", x: 770.5, y: 394.5, tone: "sub" },
    { label: "Developer", x: 1049.5, y: 394.5, tone: "sub" },
    { label: "Search", x: 861, y: 565.5, tone: "main" },
    { label: "Search results", x: 1069, y: 565.5, tone: "main" },
    { label: "Switch: compounds / properties", x: 1357, y: 565.5, tone: "teal" },
    { label: "Compounds view", x: 120, y: 824.5, tone: "sub" },
    { label: "Properties view", x: 120, y: 964.5, tone: "sub" },
    { label: "Compound page", x: 445, y: 825.5, tone: "main" },
    { label: "Unit details", x: 766, y: 895.5, tone: "main" },
    { label: "Call", x: 1021, y: 824.5, tone: "sub" },
    { label: "WhatsApp", x: 1021, y: 964.5, tone: "sub" },
    { label: "Lead in the CRM", x: 1268, y: 895.5, tone: "main" },
    { label: "Sales agent calls back", x: 1575, y: 895.5, tone: "teal" },
  ],
};
/* The same flow for a phone, as one path: each step (an index into
   pills) with the choices that branch from it. */
const FLOW_STEPS: [number, number[]][] = [
  [0, []], [1, []], [5, [2, 3, 4]], [6, []], [7, [8, 9]], [10, []], [11, [12, 13]], [14, []], [15, []],
];
/* The connectors of the Figma flow, in the order a buyer walks them. */
const FLOW_LINES = [
  "M495 600H565", "M791 600H861",
  "M693.5 465.5V501.5C693.5 510.833 698.167 515.5 707.5 515.5H916C925.333 515.5 930 520.167 930 529.5V565.5",
  "M900 465.5V501.5C900 510.833 904.667 515.5 914 515.5H916C925.333 515.5 930 520.167 930 529.5V565.5",
  "M1136.5 465.5V501.5C1136.5 510.833 1131.83 515.5 1122.5 515.5H944C934.667 515.5 930 520.167 930 529.5V565.5",
  "M999 600H1069", "M1287 600H1357",
  "M1561.5 634.5V746C1561.5 755.333 1556.83 760 1547.5 760H94C84.6667 760 80 764.667 80 774V846C80 855.333 84.6667 860 94 860H120",
  "M1561.5 634.5V746C1561.5 755.333 1556.83 760 1547.5 760H94C84.6667 760 80 764.667 80 774V986C80 995.333 84.6667 1000 94 1000H120",
  "M375 860H445",
  "M696 860H717C726.333 860 731 864.667 731 874V916C731 925.333 735.667 930 745 930H766",
  "M348 1000H543C552.333 1000 557 995.333 557 986V944C557 934.667 561.667 930 571 930H766",
  "M951 930H972C981.333 930 986 925.333 986 916V874C986 864.667 990.667 860 1000 860H1021",
  "M951 930H972C981.333 930 986 934.667 986 944V986C986 995.333 990.667 1000 1000 1000H1021",
  "M1126 860H1183C1192.33 860 1197 864.667 1197 874V916C1197 925.333 1201.67 930 1211 930H1268",
  "M1198 1000H1219C1228.33 1000 1233 995.333 1233 986V944C1233 934.667 1237.67 930 1247 930H1268",
  "M1505 930H1575",
];
function Connectors() {
  const ref = useRef<SVGSVGElement>(null);
  const go = useSeen(ref, 0.25);
  const reduce = useReduced();
  return (
    <svg ref={ref} viewBox="0 0 1920 1150" className="nb-layer nb-img nb-flip-rtl nb-flow-lines" aria-hidden="true" fill="none">
      {FLOW_LINES.map((dd, i) => reduce
        ? <path key={i} d={dd} />
        : <motion.path key={i} d={dd}
            initial={{ pathLength: 0 }}
            animate={go ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: DURATION.slow, ease: EASE_OUT, delay: 0.2 + i * BOARD.stagger * 1.5 }} />)}
    </svg>
  );
}
export function B06({ d }: { d: D06 }) {
  return (
    <Board h={1150} bg="var(--nb-surface)" label={d.eyebrow}>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} leadClass="nb-lead--normal" />
      <Fig x={0} y={0} fw={1920} fh={1150} rise={false} desk className="nb-fig--overlay">
        {/* The connectors draw themselves along the path a buyer takes,
            one after another, as the board comes on screen. */}
        <Connectors />
        {d.pills.map((p, i) => (
          <At key={i} x={p.x} y={p.y} i={1 + i * 0.6} className={`nb-flow nb-flow--${p.tone}`}>{p.label}</At>
        ))}
      </Fig>
      {/* Below 768 the diagram becomes the path it describes. */}
      <At x={120} y={400} className="nb-mob nb-flowsteps" as="div">
        <ol>
          {FLOW_STEPS.map(([step, opts], n) => (
            <li key={step}>
              {n > 0 && (
                <svg className="nb-flowsteps__arrow" viewBox="0 0 16 28" aria-hidden="true">
                  <path d="M8 1v25M2 20l6 6 6-6" />
                </svg>
              )}
              <span className={`nb-flow nb-flow--${d.pills[step].tone}`}>{d.pills[step].label}</span>
              {opts.length > 0 && (
                <span className="nb-flowsteps__opts">
                  {opts.map((o) => <span key={o} className={`nb-flow nb-flow--${d.pills[o].tone}`}>{d.pills[o].label}</span>)}
                </span>
              )}
            </li>
          ))}
        </ol>
      </At>
    </Board>
  );
}

/* ---------- 07 · Visual language ---------- */
export type D07 = {
  eyebrow: string; heading: Heading; lead: string;
  typeface: string; specimen: [string, string];
  specs: { label: string; value: string }[];
  weights: [string, string, string, string];
  colourLabel: string; colourText: string;
  swatches: { name: string; hex: string; share: string }[];
};
export const d07: D07 = {
  eyebrow: "Typography and colour",
  heading: ["One typeface,", "colour only where you act."],
  lead: "Poppins carries every screen on desktop, mobile web and the app. Colour is kept for things a buyer can press, so a blue shape always means an action.",
  typeface: "Typeface",
  specimen: ["Poppins", "Light"],
  specs: [
    { label: "Font sizes", value: "12 – 60 px" },
    { label: "Line height", value: "110 – 160%" },
    { label: "Letter spacing", value: "-2% on headings" },
  ],
  weights: ["Light", "Regular", "Medium", "SemiBold"],
  colourLabel: "Colour",
  colourText: "Measured on six app screens, photos left out. 95% of every screen is surface, lines and text, so the few coloured shapes stand out as the things to press.",
  swatches: [
    { name: "Surface", hex: "#F8F9FA / #FFFFFF", share: "78.5%" },
    { name: "Lines", hex: "#DBE3EB", share: "9.7%" },
    { name: "Text", hex: "#13222F / #5F6F7E", share: "7.2%" },
    { name: "Nawy blue", hex: "#015C9A", share: "2.5%" },
    { name: "Teal", hex: "#7DCBC1", share: "1.7%" },
    { name: "Navy", hex: "#0C304D", share: "0.2%" },
    { name: "Orange", hex: "#FF5E00", share: "0.2%" },
  ],
};
/* The donut's arcs as drawn in Figma, largest first. Each draws in turn. */
const DONUT = [
  { d: "M308.725 34.0413C363.65 35.0026 416.976 52.695 461.583 84.7566C506.19 116.818 539.956 161.724 558.373 213.478C576.791 265.233 578.983 321.374 564.659 374.407C550.334 427.44 520.173 474.842 478.202 510.285C436.232 545.728 384.448 567.526 329.765 572.768C275.082 578.01 220.101 566.447 172.161 539.624C124.221 512.8 85.6043 471.991 61.4648 422.645C37.3254 373.299 28.8123 317.764 37.0619 263.453", c: "var(--nawy-cloud)" },
  { d: "M38.6442 254.137C48.1623 203.485 71.9788 156.615 107.28 119.064", c: "var(--nawy-steel)" },
  { d: "M113.872 112.293C140.265 86.1184 171.777 65.6749 206.437 52.2434", c: "var(--nawy-grey)" },
  { d: "M215.306 48.9835C225.7 45.3685 236.306 42.3924 247.063 40.0717", c: "var(--nawy-blue)" },
  { d: "M256.333 38.2409C262.705 37.0981 269.116 36.1847 275.554 35.5027", c: "var(--nawy-teal)" },
  { d: "M284.983 34.6705C286.33 34.5754 287.678 34.4904 289.025 34.4156", c: "var(--nawy-navy)" },
  { d: "M298.468 34.0567C299.818 34.029 301.168 34.0115 302.518 34.0041", c: "var(--nawy-orange)" },
];
/* The donut builds as one clockwise sweep: each arc starts where the last
   ended, and its swatch and share land as it finishes. Seconds. */
const ARC_TIME = [1.6, 0.5, 0.45, 0.35, 0.3, 0.3, 0.3];
const ARC_START = ARC_TIME.map((_, i) => 0.3 + ARC_TIME.slice(0, i).reduce((a, b) => a + b, 0));
const ARC_END = ARC_START.map((t, i) => t + ARC_TIME[i]);
const SWATCH_POS = [[1290, 1300], [1380, 1450], [1350, 1610], [1240, 1760], [330, 1530], [300, 1720], [560, 1860]];
const SWATCH_FILL = ["var(--nawy-cloud)", "var(--nawy-steel)", "var(--nawy-grey)", "var(--nawy-blue)", "var(--nawy-teal)", "var(--nawy-navy)", "var(--nawy-orange)"];
export function B07({ d }: { d: D07 }) {
  const donutRef = useRef<SVGSVGElement>(null);
  const go = useSeen(donutRef, 0.5);
  const reduce = useReduced();
  return (
    <Board h={2000} bg="var(--nb-page)" label={d.eyebrow}>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} leadClass="nb-lead--normal" />
      <At x={163} y={440} i={3} className="nb-chiplabel">{d.typeface}</At>
      <At x={163} y={470} as="p" i={3} className="fs-260 nb-medium nb-navy nb-lh-1 nb-track-giant nb-nowrap nb-m-giant">
        {d.specimen[0]} <span className="nb-light nb-blue">{d.specimen[1]}</span>
      </At>
      <At x={1380} y={860} w={420} i={4} className="nb-specs">
        {d.specs.map((s, i) => (
          <p key={i} className="nb-specs__row fs-16 nb-lh-n nb-m-small">
            <span className="nb-muted">{s.label}</span><span className="nb-medium nb-ink"><bdi>{s.value}</bdi></span>
          </p>
        ))}
      </At>
      <At x={120} y={990} w={1682} h={22} desk i={5} className="nb-wipe" style={seq(5)}><Img className="nb-img" src={asset("07-weight-ruler.svg")} alt="" /></At>
      <At x={200} y={975} w={1500} i={5} className="nb-weights">
        {d.weights.map((w, i) => (
          <span key={i} className={`nb-weight ${i === 2 ? "nb-weight--on" : ""}`}
                style={{ fontWeight: [300, 400, 500, 600][i], insetInlineStart: u(i * 450) }}>{w}</span>
        ))}
      </At>
      <At x={120} y={1170} as="p" i={6} className="nb-eyebrow">{d.colourLabel}</At>
      <At x={120} y={1210} w={620} as="p" i={6} className="nb-lead nb-lead--normal">{d.colourText}</At>
      <Fig x={656} y={1256} fw={608} fh={608} i={6}>
        <motion.svg ref={donutRef} viewBox="0 0 608 608" className="nb-img" aria-hidden="true" style={{ overflow: "visible" }}
             initial={false} animate={reduce || go ? { rotate: 0 } : { rotate: -90 }}
             transition={{ duration: ARC_END[ARC_END.length - 1], ease: EASE_OUT }}>
          {DONUT.map((s, i) => reduce
            ? <path key={i} d={s.d} stroke={s.c} strokeWidth={34} strokeLinecap="round" fill="none" />
            : <motion.path key={i} d={s.d} stroke={s.c} strokeWidth={34} strokeLinecap="round" fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={go ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                transition={{ pathLength: { duration: ARC_TIME[i], ease: i === 0 ? "easeIn" : "linear", delay: ARC_START[i] },
                              opacity: { duration: 0.01, delay: ARC_START[i] } }} />)}
        </motion.svg>
        <At x={164} y={284.87} w={280} rise={false} className="nb-logo">
          <Img src={asset("07-logo-mark.svg")} alt="" style={{ width: u(41.456), height: u(37.76) }} />
          <Img src={asset("07-logo-word.svg")} alt="Nawy" style={{ width: u(122.409), height: u(38.267) }} />
        </At>
      </Fig>
      {d.swatches.map((s, i) => (
        <motion.div key={i} className="nb-at nb-swatch" style={pos(SWATCH_POS[i][0], SWATCH_POS[i][1])}
          initial={false}
          animate={reduce || go ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: DURATION.base, ease: EASE_OUT, delay: reduce ? 0 : ARC_END[i] - 0.15 }}>
          <span className="nb-swatch__dot" style={{ background: SWATCH_FILL[i] }} />
          <span className="nb-swatch__text">
            <span className="fs-17 nb-medium nb-ink nb-lh-n nb-m-small">{s.name}</span>
            <span className="fs-14 nb-muted nb-lh-n nb-m-small"><bdi>{s.hex}</bdi></span>
          </span>
          <span className="fs-20 nb-semibold nb-navy nb-lh-n nb-m-body">
            <CountUp value={s.share} play={go} delay={ARC_END[i] - 0.15} duration={0.8} />
          </span>
        </motion.div>
      ))}
    </Board>
  );
}

/* ---------- 07b · Store screenshots ---------- */
export type D07b = {
  eyebrow: string; heading: Heading; lead: string;
  app: string; tagline: string;
  panels: Heading[]; planLabel: string; planValue: string; call: string; whatsapp: string;
};
export const d07b: D07b = {
  eyebrow: "App stores",
  heading: ["Three panels,", "one story from search to call."],
  lead: "The store listing is where mobile-web visitors decide to install. Each panel answers one question a premium buyer has, in the same order the app does.",
  app: "Nawy", tagline: "Homes in premium compounds",
  panels: [
    ["Find your home", "in a premium compound."],
    ["See the payment plan", "before you visit."],
    ["Talk to sales", "in one tap."],
  ],
  planLabel: "Down payment", planValue: "from 5%",
  call: "Call", whatsapp: "WhatsApp",
};
function StoreHead({ d, i, dark }: { d: D07b; i: number; dark: boolean }) {
  return (
    <>
      {[0, 1, 2].map((k) => (
        <span key={k} className={`nb-progress ${dark ? (k === 0 ? "nb-progress--on-dark" : "nb-progress--dim") : "nb-progress--navy"}`}
              style={{ left: u(36 + k * 140) }} />
      ))}
      <span className="nb-appicon nb-appicon--sm" style={{ position: "absolute", left: u(36), top: u(56) }}>
        <Img src={asset("07b-appicon.svg")} alt="" />
      </span>
      <p className={`fs-20 nb-semibold nb-lh-n ${dark ? "nb-white" : "nb-navy"}`} style={{ position: "absolute", left: u(100), top: u(60) }}>{d.app}</p>
      <p className={`fs-14 nb-lh-n nb-nowrap ${dark ? "nb-on-dark-faint" : "nb-grey"}`} style={{ position: "absolute", left: u(100), top: u(86) }}>{d.tagline}</p>
      <h3 className={`nb-display fs-36 nb-lh-115 ${dark ? "nb-white" : "nb-navy"}`} style={{ position: "absolute", left: u(36), top: u(150), width: u(448) }}>
        <span className={["nb-teal", "nb-blue", "nb-muted"][i]}>{d.panels[i][0]}</span><span>{d.panels[i][1]}</span>
      </h3>
    </>
  );
}
function StoreBadges() {
  return (
    <>
      <span className="nb-badge fs-17" style={{ position: "absolute", left: u(36), top: u(890), width: u(214), height: u(52) }}>
        <Img src={asset("07b-apple.svg")} alt="" />App Store
      </span>
      <span className="nb-badge fs-17" style={{ position: "absolute", left: u(270), top: u(890), width: u(214), height: u(52) }}>
        <Img src={asset("07b-play.svg")} alt="" />Google Play
      </span>
    </>
  );
}
export function B07b({ d }: { d: D07b }) {
  return (
    <Board h={1440} bg="var(--nb-page)" label={d.eyebrow}>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} />
      <Fig x={120} y={360} fw={520} fh={980} i={3} className="nb-panel nb-panel--navy">
        <StoreHead d={d} i={0} dark />
        <div className="nb-frame" style={{ left: u(36), top: u(300), width: u(448), height: u(560), right: "auto", bottom: "auto", borderRadius: "var(--r-28)" }}>
          <Img className="nb-crop" src={asset("07b-photo.webp")} alt="A premium compound"
               style={{ left: u(-230), top: u(-20), width: u(1050), height: u(590) }} />
        </div>
        <StoreBadges />
      </Fig>
      <Fig x={700} y={360} fw={520} fh={980} i={4} className="nb-panel nb-panel--tint">
        <StoreHead d={d} i={1} dark={false} />
        <At x={100} y={300} w={320} rise={false}><Phone src={asset("07b-screen.webp")} alt="The payment plan in the app" /></At>
        <At x={270} y={546} w={214} h={96} i={1} className="nb-glass nb-glass--plan">
          <p className="fs-14 nb-medium nb-grey nb-lh-n" style={{ position: "absolute", left: u(18.5), top: u(16.5) }}>{d.planLabel}</p>
          <p className="fs-26 nb-semibold nb-navy nb-lh-n nb-nowrap" style={{ position: "absolute", left: u(18.5), top: u(38.5) }}>{d.planValue}</p>
        </At>
        <div className="nb-panel__fade" />
        <StoreBadges />
      </Fig>
      <Fig x={1280} y={360} fw={520} fh={980} i={5} className="nb-panel nb-panel--white">
        <div className="nb-frame">
          <Img className="nb-crop" src={asset("3d-house.webp")} alt="" style={{ left: u(-718), top: u(-20), width: u(1956), height: u(1100) }} />
        </div>
        <StoreBadges />
        <StoreHead d={d} i={2} dark={false} />
        <div className="nb-callrow" style={{ top: u(720) }}>
          <At x={0} y={0} w={210} h={72} i={1} className="nb-glass nb-glass--call" style={{ position: "relative", left: "auto", top: "auto" }}>
            <span className="nb-callicon" style={{ background: "var(--nb-strong)" }}><Img src={asset("07b-call.svg")} alt="" /></span>
            <span className="fs-20 nb-semibold nb-navy nb-lh-n">{d.call}</span>
          </At>
          <At x={0} y={0} w={222} h={72} i={2} className="nb-glass nb-glass--call" style={{ position: "relative", left: "auto", top: "auto" }}>
            <span className="nb-callicon" style={{ background: "var(--nb-teal)" }}><Img src={asset("07b-whatsapp.svg")} alt="" /></span>
            <span className="fs-20 nb-semibold nb-navy nb-lh-n">{d.whatsapp}</span>
          </At>
        </div>
      </Fig>
    </Board>
  );
}

/* ---------- 07c · Brand posters ---------- */
export type D07c = { poster1: Heading; cta: string; stores: [string, string]; move: string; smarter: string; tagline: string };
export const d07c: D07c = {
  poster1: ["The key is", "one search away."],
  cta: "Explore on nawy.com",
  stores: ["On the App Store", "and Google Play"],
  move: "Move", smarter: "smarter.",
  tagline: "Premium compounds, clear payment plans.",
};
export function B07c({ d }: { d: D07c }) {
  return (
    <Board h={1300} bg="var(--nb-page)" label="Brand posters">
      <Fig x={100} y={100} fw={840} fh={1100} i={0} className="nb-panel nb-panel--navy">
        <div className="nb-frame" style={{ height: u(731), bottom: "auto" }}>
          <Img className="nb-crop" src={asset("07c-photo-key.webp")} alt="Keys handed over at a new home"
               style={{ left: u(-420), top: 0, width: u(1300), height: u(731) }} />
        </div>
        <div className="nb-poster__fade" />
        <div className="nb-logo" style={{ position: "absolute", left: u(56), top: u(56), gap: u(9.013) }}>
          <Img src={asset("07c-logo-mark.svg")} alt="" style={{ width: u(53.377), height: u(48.619) }} />
          <Img src={asset("07c-logo-word-white.svg")} alt="Nawy" style={{ width: u(157.61), height: u(49.271) }} />
        </div>
        <At x={56} y={760} w={740} as="h3" i={1} className="nb-display fs-72 nb-white nb-poster__title">
          <span className="nb-teal">{d.poster1[0]}</span><span>{d.poster1[1]}</span>
        </At>
        <At x={56} y={980} w={300} h={64} i={2} className="nb-cta">{d.cta}</At>
        <p className="fs-16 nb-on-dark-faint nb-lh-14 nb-end" style={{ position: "absolute", insetInlineEnd: u(50), top: u(990), width: u(190) }}>
          {d.stores[0]}<br />{d.stores[1]}
        </p>
      </Fig>
      <Fig x={980} y={100} fw={840} fh={1100} i={1} className="nb-panel nb-panel--page">
        <div className="nb-frame" style={{ top: u(300) }}>
          <Img className="nb-crop" src={asset("3d-house.webp")} alt="" style={{ left: u(-330), top: 0, width: u(1500), height: u(844) }} />
        </div>
        <div className="nb-poster__fade nb-poster__fade--light" />
        <div className="nb-logo" style={{ position: "absolute", left: u(56), top: u(56), gap: u(9.013) }}>
          <Img src={asset("07c-logo-mark.svg")} alt="" style={{ width: u(53.377), height: u(48.619) }} />
          <Img src={asset("07c-logo-word-navy.svg")} alt="Nawy" style={{ width: u(157.61), height: u(49.271) }} />
        </div>
        <At x={48} y={140} as="p" i={2} className="fs-190 nb-medium nb-navy nb-lh-1 nb-track-giant nb-nowrap">{d.move}</At>
        <At x={52} y={320} as="p" i={3} className="fs-200 nb-blue nb-lh-1 nb-nowrap nb-serif">{d.smarter}</At>
        <At x={56} y={1020} as="p" i={4} className="fs-20 nb-medium nb-navy nb-lh-n nb-nowrap">{d.tagline}</At>
      </Fig>
    </Board>
  );
}

/* ---------- 08 · Outcome ---------- */
export type D08 = { eyebrow: string; heading: Heading; stats: { value: string; text: string }[] };
export const d08: D08 = {
  eyebrow: "Outcome",
  heading: ["One switch,", "far fewer buyers lost."],
  stats: [
    { value: "13%", text: "drop-off on search results, down from 58% after the switch." },
    { value: "90%", text: "of traffic came from phones, so every screen was designed for the phone first." },
    { value: "1 tap", text: "from any unit page to a call or a WhatsApp chat with sales." },
  ],
};
export function B08({ d }: { d: D08 }) {
  return (
    <Board h={1000} bg="var(--nb-strong)" label={d.eyebrow}>
      <Header eyebrow={d.eyebrow} heading={d.heading} tone="dark" />
      {d.stats.map((s, i) => (
        <At key={i} x={120 + i * 570} y={520} w={460} h={260} i={2 + i} className="nb-outcome">
          <p className="fs-96 nb-light nb-white nb-lh-n nb-nowrap nb-m-stat"><CountUp value={s.value} /></p>
          <p className="fs-20 nb-muted nb-lh-n nb-m-body" style={{ marginTop: u(6), width: u(420) }}>{s.text}</p>
        </At>
      ))}
    </Board>
  );
}

/* ---------- 09 · Thank you ---------- */
export type D09 = { thank: [string, string]; byline: string };
export const d09: D09 = { thank: ["Thank", "you"], byline: "Mohab Hany · Senior Product Designer" };
export function B09({ d }: { d: D09 }) {
  return (
    <Board h={900} bg="var(--nb-page)" label="Thank you">
      <At x={0} y={300} w={1920} as="p" i={0} className="fs-200 nb-medium nb-navy nb-lh-n nb-center nb-track-giant nb-nowrap nb-m-giant nb-m-oneline">
        {d.thank[0]} <span className="nb-light nb-blue">{d.thank[1]}</span>
      </At>
      <At x={0} y={610} w={1920} as="p" i={1} className="fs-22 nb-grey nb-lh-n nb-center nb-m-body">{d.byline}</At>
    </Board>
  );
}
