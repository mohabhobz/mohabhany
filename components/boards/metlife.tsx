"use client";

/* ============================================================
   METLIFE eSERVICES BOARDS
   The 19 boards of the MetLife eServices case study (a Cyshield hiring
   task), placed at the coordinates of the Figma story (file
   emOgV9YHvyICVSzb3Ni1Pc, frame 227:636). Built on the board kit;
   MetLife's type and colour come from styles/metlife-boards.css via
   the .ml scope. Words live in the d* objects so the Arabic file can
   replace them. Phones are pictures exported from Figma; on the boards
   Figma animates (08 to 12), every animated layer is its own picture,
   played with the Figma Motion timeline while it is on screen.
   ============================================================ */

import { animate, motion, useInView } from "motion/react";
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { BOARD, DURATION, EASE_OUT } from "@/lib/motion";
import { At, Board, DrawPath, Fig, Img, useReduced, useSeen } from "./kit";
import { mlFonts } from "./metlife-fonts";
import { M, P, type Ease, type Spec } from "./metlife-layers";

/* New folder name for every changed asset: /uploads is served immutable. */
const mAsset = (name: string) => `/uploads/metlife-cs5/${name}`;
const pic = (name: string) => mAsset(`${name}.webp`);

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/* ---------------------------------------------------------------
   PIECES
   --------------------------------------------------------------- */
function MlBoard({ h, bg, label, children, fixed = true, m }: {
  h: number; bg: string; label: string; children: ReactNode;
  /** fixed: keeps its left-to-right composition in Arabic (phones and
      photos cannot be mirrored); the words still read right to left. */
  fixed?: boolean;
  /** The board's ground on a phone, when the desktop one is a picture. */
  m?: "dark" | "brand";
}) {
  return (
    <div className={`ml ${mlFonts} ${fixed ? "ml--fixed" : ""} ${m ? `ml--m-${m}` : ""}`}>
      <Board h={h} bg={bg} label={label}>{children}</Board>
    </div>
  );
}

type TProps = {
  x: number; y: number; w?: number; fs: number; wt?: 4 | 5 | 6 | 7; lh?: number; ls?: number;
  c?: string; mono?: boolean; up?: boolean; i?: number; as?: "p" | "h2" | "h3" | "div" | "span";
  className?: string; children: ReactNode; desk?: boolean;
};
/** Text at Figma coordinates: size, weight, line height, tracking, colour. */
function T({ x, y, w, fs, wt = 4, lh, ls, c = "ink", mono, up, i = 0, as = "p", className = "", children, desk }: TProps) {
  const style = { "--fs": fs, ...(lh ? { "--lh": lh } : {}), ...(ls != null ? { "--ls": `${ls}em` } : {}) } as Vars;
  return (
    <At x={x} y={y} w={w} i={i} as={as} desk={desk} style={style}
        className={`ml-t ml-w${wt} ml-c-${c} ${mono ? "ml-mono" : ""} ${up ? "ml-up" : ""} ${className}`}>{children}</At>
  );
}
/** The small labels: Geist Mono, upper case, tracked. */
const Eyebrow = (p: Omit<TProps, "fs"> & { fs?: number }) =>
  <T fs={16} wt={5} c="blue" mono up {...p} />;
/** A heading: Inter Semi Bold, tight, tracked in. */
const Head = (p: Omit<TProps, "wt">) =>
  <T as="h2" wt={6} lh={1.04} ls={-0.03} i={1} {...p} />;

/** Inline text inside a composed block. */
function S({ fs, wt = 4, c = "ink", lh, mono, up, className = "", children, as = "span" }: {
  fs: number; wt?: 4 | 5 | 6 | 7; c?: string; lh?: number; mono?: boolean; up?: boolean;
  className?: string; children: ReactNode; as?: "span" | "p" | "h3" | "strong";
}) {
  const Tag = as;
  return <Tag className={`ml-t ml-w${wt} ml-c-${c} ${mono ? "ml-mono" : ""} ${up ? "ml-up" : ""} ${className}`}
              style={{ "--fs": fs, ...(lh ? { "--lh": lh } : {}) } as Vars}>{children}</Tag>;
}

/** An exported picture at its Figma render bounds. */
function Pic({ n, i = 0, alt = "", desk, r, className = "" }: {
  n: string; i?: number; alt?: string; desk?: boolean; r?: number; className?: string;
}) {
  const p = P[n];
  return (
    <At x={p.x} y={p.y} w={p.w} h={p.h} i={i} desk={desk}
        className={`ml-pic ${r ? "ml-pic--r" : ""} ${className}`}
        style={{ "--ar": `${p.w} / ${p.h}`, ...(r ? { "--r": r } : {}) } as Vars}>
      <Img src={pic(n)} alt={alt} />
    </At>
  );
}

/** A photo or film that covers part of the board; first block on a phone. */
function Media({ x = 0, w = 1920, children, shades, focus }: {
  x?: number; w?: number; children: ReactNode; shades?: ReactNode; focus?: string;
}) {
  return (
    <div className="nb-layer nb-m-media" style={(focus ? { "--nb-m-focus": focus } : {}) as Vars}>
      <div className="ml-ph" style={{ "--x": x, "--w": w } as Vars}>{children}</div>
      {shades}
    </div>
  );
}
/** A wash, glow or line drawn behind the board's content (desktop only). */
const Wash = ({ style, className = "ml-wash" }: { style: CSSProperties; className?: string }) =>
  <div className={`${className} nb-desk`} style={style} aria-hidden="true" />;
const box = (x: number, y: number, w: number, h: number): CSSProperties =>
  ({ left: `calc(${x} * var(--u))`, top: `calc(${y} * var(--u))`, width: `calc(${w} * var(--u))`, height: `calc(${h} * var(--u))` });

/** Figma's Motion badge on the animated boards. */
const Badge = ({ x, y }: { x: number; y: number }) => (
  <At x={x} y={y} w={119} h={50} i={2} desk className="ml-badge">
    <i aria-hidden="true" /><S fs={13} wt={5} c="ink" mono up>Motion</S>
  </At>
);

/** A number that counts up and keeps its grouping: 1.3, 500K, 1,600, 83.4%. */
function Count({ value, className, style }: { value: string; className?: string; style?: Vars }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useSeen(ref, 0.5);
  const reduce = useReduced();
  const m = value.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/s);
  const [shown, setShown] = useState(m && !reduce ? `${m[1]}0${m[3]}` : value);
  useEffect(() => {
    if (!m || reduce) { setShown(value); return; }
    if (!seen) return;
    const raw = m[2].replace(/,/g, "");
    const target = parseFloat(raw);
    const dec = (raw.split(".")[1] ?? "").length;
    const group = m[2].includes(",");
    const c = animate(0, target, {
      duration: BOARD.count, ease: EASE_OUT,
      onUpdate: (v) => {
        const n = group ? Math.round(v).toLocaleString("en-US") : v.toFixed(dec);
        setShown(`${m[1]}${n}${m[3]}`);
      },
    });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, value, reduce]);
  return (
    <span ref={ref} className={className} style={style} dir="ltr">
      <span aria-hidden="true">{shown}</span><span className="sr-only">{value}</span>
    </span>
  );
}

/* ---------------------------------------------------------------
   DEVICES AND FIGMA MOTION
   A Group is one composite (its own unit, full width on a phone).
   Shots sit in it by their Figma render bounds. A Device is a phone
   whose animated layers are separate pictures, nested as in Figma,
   each clipped by the frame that clips it there.
   --------------------------------------------------------------- */
const GroupCtx = createContext({ gx: 0, gy: 0, play: false });

function Group({ x, y, w, h, i = 0, desk, children }: {
  x: number; y: number; w: number; h: number; i?: number; desk?: boolean; children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  /* The loops run only while the phones are on screen. */
  const onScreen = useInView(ref, { amount: 0.3 });
  const reduce = useReduced();
  return (
    <Fig x={x} y={y} fw={w} fh={h} i={i} desk={desk} className="ml-group">
      <div ref={ref} style={{ position: "absolute", inset: 0 }}>
        <GroupCtx.Provider value={{ gx: x, gy: y, play: onScreen && !reduce }}>{children}</GroupCtx.Provider>
      </div>
    </Fig>
  );
}

function Shot({ n, alt = "" }: { n: string; alt?: string }) {
  const { gx, gy } = useContext(GroupCtx);
  const p = P[n];
  return (
    <div className="ml-shot" style={{ "--x": p.x - gx, "--y": p.y - gy, "--w": p.w, "--h": p.h } as Vars}>
      <Img src={pic(n)} alt={alt} />
    </div>
  );
}

/* Each phone was drawn at a scale of the 393-wide iPhone frame the
   Motion values are written in. */
const DEV_SCALE: Record<string, number> = {
  home: 1.15, "fc-list": 0.86, "fc-map": 0.86, "fc-provider": 0.86,
  "ap-1": 0.78, "ap-2": 0.78, "ap-3": 0.78, "ap-4": 0.78,
  "card-my": 0.92, "card-open": 0.92, "ar-ar": 0.9,
};
const LAYERS = Object.keys(P).filter((k) => P[k].parent);
const kidsOf = (parent: string) => LAYERS.filter((k) => P[k].parent === parent);

const LOOP = 8;
/* Figma's spring, as Figma Motion writes it. */
const spring = (t: number) => 1 - Math.exp(-t * 7.6657) * (Math.cos(t * 6.7605) + 1.1339 * Math.sin(t * 6.7605));
type EaseFn = "linear" | "easeOut" | "easeInOut" | number[] | ((t: number) => number);
const toEase = (e: Ease): EaseFn => (e === "s" ? spring : (e as EaseFn));

/** The Figma timeline of one layer, in CSS terms: moves as a share of the
    layer's own size, so it holds at every board width. */
function timeline(spec: Spec, w: number, h: number, s: number) {
  const anim: Record<string, (number | string)[]> = {};
  const trans: Record<string, object> = {};
  const rest: Record<string, number | string> = {};
  for (const [k, tr] of Object.entries(spec)) {
    const v = tr.v as number[];
    let key = k;
    let vals: (number | string)[] = v;
    if (k === "x") { vals = v.map((a) => `${(a * s / w) * 100}%`); rest.x = "0%"; }
    else if (k === "y") { vals = v.map((a) => `${(a * s / h) * 100}%`); rest.y = "0%"; }
    else if (k === "scale") { rest.scale = 1; }
    else if (k === "width" || k === "height") {
      const max = Math.max(...v);
      key = "clipPath";
      vals = v.map((a) => k === "width" ? `inset(0% ${(1 - a / max) * 100}% 0% 0%)` : `inset(0% 0% ${(1 - a / max) * 100}% 0%)`);
      rest.clipPath = "inset(0% 0% 0% 0%)";
    }
    anim[key] = vals;
    const ease = Array.isArray(tr.e) && (typeof tr.e[0] !== "number") ? (tr.e as Ease[]).map(toEase) : toEase(tr.e as Ease);
    trans[key] = { duration: LOOP, times: tr.t, ease, repeat: Infinity, repeatType: "loop" };
  }
  return { anim, trans, rest };
}

function Layer({ n, ox, oy, s }: { n: string; ox: number; oy: number; s: number }) {
  const { play } = useContext(GroupCtx);
  const L = P[n];
  const spec = M[L.id];
  const c = L.clip;
  const bx = c ? c.x : ox, by = c ? c.y : oy;
  const t = spec ? timeline(spec, L.w, L.h, s) : null;
  const op = L.op ?? 1;
  const inner = (
    <motion.div className="ml-ly"
      style={{ "--x": L.x - bx, "--y": L.y - by, "--w": L.w, "--h": L.h } as Vars}
      initial={false}
      animate={t && play ? t.anim : { opacity: op, ...(t?.rest ?? {}) }}
      transition={t && play ? t.trans : { duration: DURATION.base, ease: EASE_OUT }}>
      <Img src={pic(n)} alt="" />
      {kidsOf(n).map((k) => <Layer key={k} n={k} ox={L.x} oy={L.y} s={s} />)}
    </motion.div>
  );
  if (!c) return inner;
  return (
    <div className="ml-clip" style={{ "--x": c.x - ox, "--y": c.y - oy, "--w": c.w, "--h": c.h, "--r": c.r } as Vars}>
      {inner}
    </div>
  );
}

/** A phone from the Figma story: the still, plus its Motion layers. */
function Device({ n, alt = "" }: { n: string; alt?: string }) {
  const { gx, gy } = useContext(GroupCtx);
  const s = DEV_SCALE[n] ?? 1;
  return (
    <>
      <Shot n={n} alt={alt} />
      {kidsOf(n).map((k) => <Layer key={k} n={k} ox={gx} oy={gy} s={s} />)}
    </>
  );
}

/** A numbered disc: gradient on light, white on the strip. */
const Num = ({ n, kind = "grad", style }: { n: ReactNode; kind?: string; style?: Vars }) =>
  <span className={`ml-icon ml-icon--${kind}`} style={style} aria-hidden="true">{n}</span>;

const DISCLAIMER = "Concept work for a Cyshield hiring task. Not affiliated with or endorsed by MetLife. All member data shown is placeholder.";

/* ---------------------------------------------------------------
   01 COVER
   --------------------------------------------------------------- */
export const d01 = {
  eyebrow: "Case study · MetLife eServices Egypt",
  heading: "Your medical\ninsurance,\none tap away.",
  lead: "A concept redesign of the member app. Find care, show your card at reception and follow approvals, without a maze of nine menus.",
  meta: [
    { k: "Role", v: "Senior Product Designer" },
    { k: "Timeline", v: "3 days" },
    { k: "Platform", v: "iOS · English + Arabic" },
  ],
  chips: [
    { t: "Card in one tap", s: "QR ready at reception" },
    { t: "Approvals you can follow", s: "Live status on Home" },
  ],
  disclaimer: DISCLAIMER,
  alt: "The redesigned Home and the member card, on two tilted iPhones",
};
export function B01({ d }: { d: typeof d01 }) {
  return (
    <MlBoard h={1200} bg="var(--ml-g-cover)" label="MetLife · Cover" m="brand">
      <Wash className="ml-glow" style={{ ...box(1180, -260, 1000, 1000), background: "color-mix(in srgb, var(--ml-glow) var(--ml-a-45), transparent)" }} />
      <Wash className="ml-glow" style={{ ...box(1380, 760, 700, 700), background: "color-mix(in srgb, var(--ml-gold) var(--ml-a-18), transparent)" }} />
      {[320, 640, 960, 1280, 1600].map((x) => <Wash key={x} className="ml-gridline" style={{ left: `calc(${x} * var(--u))` }} />)}

      <At x={140} y={250} i={0} className="ml-row" style={{ "--px": 0, "--g": 14 } as Vars}>
        <span className="ml-dot" aria-hidden="true" />
        <S fs={18} wt={5} c="d-eyebrow" mono>{d.eyebrow}</S>
      </At>
      <T x={140} y={309} w={770} fs={124} wt={6} lh={0.96} ls={-0.04} c="white" as="h2" i={1}>{d.heading}</T>
      <T x={140} y={702} w={720} fs={26} c="d-lead" i={2}>{d.lead}</T>
      <At x={140} y={855} i={3} className="ml-meta">
        {d.meta.map((m, k) => (
          <div key={m.k} style={{ width: k === 0 ? "calc(260 * var(--u))" : k === 1 ? "calc(74 * var(--u))" : "auto" }}>
            <S fs={14} c="d-label" mono up>{m.k}</S>
            <S fs={22} wt={6} c="white" className="ml-nowrap">{m.v}</S>
          </div>
        ))}
      </At>

      <Group x={1019} y={92} w={901} h={1108} i={1}>
        <Shot n="cover-card" alt="" />
        <Shot n="cover-home" alt={d.alt} />
      </Group>
      {d.chips.map((c, k) => (
        <At key={c.t} x={k ? 824 : 930} y={k ? 915 : 800} w={k ? 356 : 269} h={90} i={4 + k}
            className="ml-glass ml-row ml-rtl" style={{ "--r": 24, "--px": 19 } as Vars}>
          <span className="ml-icon ml-icon--gold">{k + 1}</span>
          <div><S fs={20} wt={6} c="white">{c.t}</S><S fs={15} c="d-lead">{c.s}</S></div>
        </At>
      ))}
      <T x={140} y={1110} w={760} fs={15} c="d-fine" i={5}>{d.disclaimer}</T>
    </MlBoard>
  );
}

/* ---------------------------------------------------------------
   01b BRAND MOMENTS
   --------------------------------------------------------------- */
export const d01b = {
  heading: "Your medical insurance,\none tap away.",
  signature: "MetLife eServices · concept",
  alt: "Brand moments: Salma with her member pass, the app icon on a home screen, the store listing, and a member in a waiting room following his approval",
};
export function B01b({ d }: { d: typeof d01b }) {
  return (
    <MlBoard h={1440} bg="var(--ml-frost)" label="MetLife · Brand moments">
      <Group x={80} y={80} w={1760} h={1280} i={0}>
        {["t1", "t2", "t3", "t4", "t5", "t6"].map((t) => <Shot key={t} n={t} alt={t === "t1" ? d.alt : ""} />)}
      </Group>
      <T x={136} y={988} w={546} fs={50} wt={6} lh={1.1} ls={-0.03} as="h2" i={2}>{d.heading}</T>
      <T x={188} y={1274} fs={17} wt={5} c="body" i={3}>{d.signature}</T>
    </MlBoard>
  );
}

/* ---------------------------------------------------------------
   01c THE CASE IN 30 SECONDS
   --------------------------------------------------------------- */
export const d01c = {
  kicker: "The case in 30 seconds",
  problemLabel: "Problem · live app",
  problem: "1.3★",
  problemBody: "Half a million members, and an app that hid the three things every visit needs.",
  resultLabel: "Result · concept",
  result: "7+ → 2",
  resultBody: "Taps to find a covered lab nearby, counted on the live app and on the prototype.",
  steps: [
    { t: "Discover", s: "56-screen audit, 2 interviews, store reviews, handbook" },
    { t: "Define", s: "Three jobs, every visit" },
    { t: "Ideate", s: "Nine doors became five tabs" },
    { t: "Design", s: "44 screens, English and Arabic" },
    { t: "Prototype", s: "Full flow with motion, both languages" },
    { t: "Test", s: "Next: usability test with members" },
  ],
  alt: "The live app's menu of nine buttons beside the redesigned Home",
};
export function B01c({ d }: { d: typeof d01c }) {
  return (
    <MlBoard h={1200} bg="var(--ml-g-case-light)" label="MetLife · The case in 30 seconds" m="dark">
      <Wash style={{ ...box(0, 0, 960, 1200), background: "var(--ml-g-case-dark)" }} />
      <Eyebrow x={100} y={560} c="d-sky" i={1}>{d.problemLabel}</Eyebrow>
      <T x={100} y={601} fs={150} wt={6} lh={1} ls={-0.04} c="white" i={2} className="ml-nowrap ml-ltr">{d.problem}</T>
      <T x={100} y={771} w={430} fs={22} c="d-body" i={3}>{d.problemBody}</T>
      <Group x={511} y={98} w={926} h={895} i={1}>
        <Shot n="case-old" alt="" />
        <Shot n="case-home" alt={d.alt} />
      </Group>
      <Eyebrow x={1370} y={560} i={1} className="ml-m-sky">{d.resultLabel}</Eyebrow>
      <T x={1370} y={601} w={470} fs={150} wt={6} lh={1} ls={-0.04} i={2} className="ml-nowrap ml-ltr ml-m-white">{d.result}</T>
      <T x={1370} y={771} w={470} fs={22} c="body" i={3} className="ml-m-dbody">{d.resultBody}</T>
      <At x={100} y={940} w={1720} h={114} i={4} className="ml-process">
        {d.steps.map((s, k) => (
          <div key={s.t}>
            <S fs={13} wt={5} c={k === 5 ? "muted" : "blue"} mono>{`0${k + 1}`}</S>
            <S fs={20} wt={6} c={k === 5 ? "muted" : "ink"}>{s.t}</S>
            <S fs={14} c="body" lh={1.4}>{s.s}</S>
          </div>
        ))}
      </At>
    </MlBoard>
  );
}

/* ---------------------------------------------------------------
   02 THE MOMENT
   --------------------------------------------------------------- */
export const d02 = {
  eyebrow: "02 · The moment",
  heading: "Three things at the reception desk.",
  lead: "A covered place, a member card and an approval. Every visit needs all three, and the live app hid each one behind a menu, an offline prompt or an error.",
  errors: [
    { t: "System Error", s: "Please try again after some time." },
    { t: "No Results found", s: "Search returned nothing, with no next step." },
    { t: "Enable Offline Search?", s: "Asked before every provider search." },
    { t: "View My Health Card", s: "Card image rotated 90°. Turn the phone at reception." },
  ],
  note: "Messages as they appear in the live app",
  alt: "Salma at a clinic reception desk, phone in hand",
};
const ERR_AT = [[1420, 500, 86], [1460, 640, 86], [1400, 790, 86], [1440, 930, 107]];
export function B02({ d }: { d: typeof d02 }) {
  return (
    <MlBoard h={1200} bg="var(--ml-night)" label="MetLife · The moment" m="dark">
      <Media focus="70% center" shades={<Wash style={{ inset: 0, background: "var(--ml-g-scrim-r)" }} />}>
        <Img className="nb-img" src={pic("moment-photo")} alt={d.alt} />
      </Media>
      <Head x={140} y={345} w={720} fs={68} c="white">{d.heading}</Head>
      <T x={140} y={511} w={600} fs={21} c="d-body" i={2}>{d.lead}</T>
      {d.errors.map((e, k) => (
        <At key={e.t} x={ERR_AT[k][0]} y={ERR_AT[k][1]} w={440} h={ERR_AT[k][2]} i={3 + k}
            className="ml-glass ml-glass--light ml-row ml-rtl" style={{ "--r": 18, "--px": 18, "--g": 17 } as Vars}>
          <span className="ml-icon ml-icon--rose" style={{ "--s": 36, "--tr": 12, "--is": 18 } as Vars}>!</span>
          <div><S fs={19} wt={6}>{e.t}</S><S fs={15} c="body" lh={1.4}>{e.s}</S></div>
        </At>
      ))}
      <T x={140} y={1110} fs={12} c="d-note" mono up i={4}>{d.note}</T>
    </MlBoard>
  );
}

/* ---------------------------------------------------------------
   03 THE PROBLEM IN NUMBERS
   --------------------------------------------------------------- */
export const d03 = {
  eyebrow: "03 · The problem in numbers",
  heading: "Half a million members.\nA 1.3-star experience.",
  lead: "Public store data before the redesign. People had the app because their employer gave them the plan, not because they liked using it.",
  stats: [
    { n: "1.3", suf: "★", k: "App Store rating", src: "iOS · 647 ratings · AppFollow" },
    { n: "1.7", suf: "★", k: "Google Play rating", src: "Android · Play Store" },
    { n: "500K", suf: "+", k: "Downloads on Play", src: "Play Store listing" },
    { n: "1,600", suf: "+", k: "Providers in the network", src: "MetLife Egypt" },
  ],
  android: "83.4%",
  androidNote: "of phones in Egypt run Android · StatCounter",
  auditLabel: "What our audit of the live app found",
  audit: [
    { t: "Provider search ends in No Results or System Error", tag: "Find care" },
    { t: "Approval status sits 3–4 taps deep, no alerts", tag: "Approvals" },
    { t: "Health card image opens rotated", tag: "Card" },
    { t: "Nine equal buttons, no clear starting point", tag: "Navigation" },
  ],
  auditNote: "56 screens audited · 47 issues · 11 critical",
};
function Meter({ value, note }: { value: string; note: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref, 0.5);
  const reduce = useReduced();
  return (
    <>
      <S fs={40} wt={6} c="blue"><Count value={value} /></S>
      <div className="ml-meter__track" ref={ref}>
        {reduce ? <div className="ml-meter__fill" /> :
          <motion.div className="ml-meter__fill" initial={{ scaleX: 0 }} animate={{ scaleX: seen ? 1 : 0 }}
                      transition={{ duration: BOARD.count, ease: EASE_OUT }} />}
      </div>
      <S fs={18} c="body">{note}</S>
    </>
  );
}
export function B03({ d }: { d: typeof d03 }) {
  return (
    <MlBoard h={1200} bg="var(--ml-mist)" label="MetLife · The problem in numbers" fixed={false}>
      <Head x={140} y={185} w={900} fs={72}>{d.heading}</Head>
      <T x={140} y={359} w={760} fs={22} c="body" i={2}>{d.lead}</T>
      <T x={1220} y={140} fs={14} wt={5} c="muted" mono up i={1}>{d.auditLabel}</T>
      <At x={1220} y={172} w={560} i={2} className="ml-audit">
        {d.audit.map((a) => (
          <div key={a.t} className="ml-audit__item">
            <S fs={18} wt={5} lh={1.3}>{a.t}</S><span className="ml-chip">{a.tag}</span>
          </div>
        ))}
      </At>
      <T x={1220} y={551} fs={14} c="muted" i={3}>{d.auditNote}</T>
      {d.stats.map((s, k) => (
        <At key={s.k} x={140 + k * 416} y={620} w={392} h={400} i={k}
            className={`ml-card ml-stat ${k === 0 ? "ml-stat--brand" : ""}`} style={{ "--r": 28 } as Vars}>
          <span className="ml-stat__n">
            <S fs={96} wt={6} c={k === 0 ? "white" : "ink"} className="ml-num" lh={1.1}><Count value={s.n} /></S>
            <S fs={40} wt={5} c={k === 0 ? "gold" : "blue"}>{s.suf}</S>
          </span>
          <div>
            <S fs={22} wt={6} c={k === 0 ? "white" : "ink"}>{s.k}</S>
            <S fs={13} c={k === 0 ? "d-label" : "muted"} mono>{s.src}</S>
          </div>
        </At>
      ))}
      <At x={140} y={1060} w={1640} h={106} i={4} className="ml-card ml-meter" style={{ "--r": 24 } as Vars}>
        <Meter value={d.android} note={d.androidNote} />
      </At>
    </MlBoard>
  );
}

/* ---------------------------------------------------------------
   04 AUDIT
   --------------------------------------------------------------- */
export const d04 = {
  eyebrow: "04 · Audit",
  heading: "56 screens. 47 issues. 11 critical.",
  lead: "Every screen of the live app, captured and reviewed against the four goals of the brief: navigation, finding care, claims and approvals, coverage.",
  tags: ["Navigation", "Find care", "Approvals", "Coverage"],
  captions: [
    "Nine equal buttons. No hierarchy, no status.",
    "An offline prompt before every search.",
    "System Error in the middle of a search.",
    "No Results found, with no next step.",
    "Approval status two levels down. No alerts.",
    "Card image rotated 90° on the phone.",
  ],
  alt: "Six screens of the live app",
};
export function B04({ d }: { d: typeof d04 }) {
  return (
    <MlBoard h={1200} bg="var(--ml-white)" label="MetLife · Audit">
      <Head x={140} y={165} w={1300} fs={68}>{d.heading}</Head>
      <T x={140} y={290} w={760} fs={21} c="body" i={2}>{d.lead}</T>
      <At x={1000} y={312} i={3} className="ml-tags">
        {d.tags.map((t) => <span key={t} className="ml-row" style={{ "--px": 0, "--g": 8 } as Vars}><span className="ml-dot" style={{ background: "var(--ml-blue)", width: "calc(6 * var(--u))", height: "calc(6 * var(--u))" }} /><S fs={13} c="muted" mono up>{t}</S></span>)}
      </At>
      <Group x={106} y={430} w={1706} h={605} i={1}>
        {[1, 2, 3, 4, 5, 6].map((k) => <Shot key={k} n={`audit-${k}`} alt={k === 1 ? d.alt : ""} />)}
        <Shot n="audit-lens" />
      </Group>
      {d.captions.map((c, k) => (
        <At key={c} x={140 + k * 278} y={1004} w={248} i={k} className="ml-cap">
          <Num n={k + 1} />
          <S fs={16} wt={5} lh={1.3}>{c}</S>
        </At>
      ))}
    </MlBoard>
  );
}

/* ---------------------------------------------------------------
   05 RESEARCH
   --------------------------------------------------------------- */
export const d05 = {
  eyebrow: "05 · Research",
  heading: "What we listened to.",
  lead: "Three days, four sources. No new survey: we used what members already say, and what the plan itself promises.",
  sources: [
    { n: "02", t: "Member interviews", s: "Mostafa H., 32 and Salma M., 34, both members on an employer medical plan." },
    { n: "647", t: "Store reviews", s: "iOS 1.3★ from 647 ratings and Play 1.7★. Read for complaints that repeat." },
    { n: "01", t: "Member handbook", s: "What the plan covers and how approvals work, set against what the app shows." },
    { n: "01", t: "Competitor app", s: "MyAXA: how another insurer handles the card, providers and claims." },
  ],
  qLabel: "The question we set",
  question: "How might a member reach care, their card and an approval without opening a menu?",
  stripLabel: "What repeated in every source",
  strip: "Three jobs, every visit.",
  jobs: ["Find a covered place nearby", "Show the card at reception", "Know where an approval stands"],
};
export function B05({ d }: { d: typeof d05 }) {
  return (
    <MlBoard h={1200} bg="var(--ml-g-light)" label="MetLife · Research" fixed={false}>
      <Head x={140} y={165} w={720} fs={68}>{d.heading}</Head>
      <T x={140} y={260} w={560} fs={21} c="body" i={2}>{d.lead}</T>
      {d.sources.map((s, k) => (
        <At key={s.t} x={k % 2 ? 1342 : 880} y={k < 2 ? 120 : 444} w={438} h={300} i={k}
            className="ml-card ml-src" style={{ "--r": 24 } as Vars}>
          <S fs={64} wt={6} c="blue" lh={1.1}>{s.n}</S>
          <S fs={22} wt={6} as="h3">{s.t}</S>
          <S fs={17} c="body" lh={1.45} as="p" className="ml-src__s">{s.s}</S>
        </At>
      ))}
      <At x={140} y={537} w={620} h={207} i={3} className="ml-card ml-question" style={{ "--r": 24 } as Vars}>
        <S fs={13} wt={5} c="blue" mono up>{d.qLabel}</S>
        <S fs={28} wt={6} lh={1.3} as="p">{d.question}</S>
      </At>
      <At x={140} y={870} w={1640} h={144} i={4} className="ml-strip">
        <div><S fs={13} c="d-lead" mono up>{d.stripLabel}</S><S fs={30} wt={6} c="white">{d.strip}</S></div>
        <div className="ml-strip__pills">
          {d.jobs.map((j, k) => (
            <div key={j} className="ml-glass" style={{ "--r": 16 } as Vars}>
              <Num n={k + 1} kind="white" /><S fs={19} wt={5} c="white" lh={1.3}>{j}</S>
            </div>
          ))}
        </div>
      </At>
    </MlBoard>
  );
}

/* ---------------------------------------------------------------
   06 PERSONA
   --------------------------------------------------------------- */
export const d06 = {
  name: "Salma Adel Farouk, 34",
  role: "Member on her employer’s medical plan · Cairo",
  eyebrow: "06 · Persona",
  heading: "Care happens between other things.",
  lead: "Built from the two interviews and the store reviews. Salma opens the app in a taxi, at a reception desk, between meetings. She has seconds, not minutes.",
  goalsLabel: "Goals",
  goals: ["Find a covered place near her, fast.", "Show her card at reception in one move.", "Know where an approval stands without asking."],
  frustLabel: "Frustrations",
  frust: ["Searches end in No Results or System Error.", "The card image is sideways on the phone.", "Approval status is buried, with no alerts."],
  journey: [
    { t: "Need care", s: "Lab test today" },
    { t: "Find a place", s: "Covered, nearby" },
    { t: "Approval", s: "Request and wait" },
    { t: "Reception", s: "Card and QR" },
    { t: "Follow up", s: "Status and next step" },
  ],
  note: "Her journey, end to end. Every board that follows maps to one of these steps.",
  alt: "Portrait of Salma at home",
};
export function B06({ d }: { d: typeof d06 }) {
  return (
    <MlBoard h={1200} bg="var(--ml-white)" label="MetLife · Persona">
      <Media w={760} focus="50% 30%" shades={<Wash style={{ ...box(0, 0, 760, 1200), background: "var(--ml-g-scrim-b)" }} />}>
        <Img className="nb-img" src={pic("salma")} alt={d.alt} />
      </Media>
      <T x={64} y={1010} fs={40} wt={6} ls={-0.02} c="white" i={1} className="ml-m-ink">{d.name}</T>
      <T x={64} y={1066} fs={19} c="d-lead" i={2} className="ml-m-body">{d.role}</T>
      <Head x={880} y={165} w={900} fs={60} lh={1.1}>{d.heading}</Head>
      <T x={880} y={313} w={820} fs={21} c="body" i={2}>{d.lead}</T>
      {[{ l: d.goalsLabel, items: d.goals, x: 880, k: "tint", m: "✓", c: "blue" }, { l: d.frustLabel, items: d.frust, x: 1342, k: "rose", m: "×", c: "red" }].map((b, j) => (
        <At key={b.l} x={b.x} y={520} w={438} i={3 + j} className="ml-card ml-list" style={{ "--r": 20 } as Vars}>
          <S fs={13} wt={5} c={b.c} mono up>{b.l}</S>
          <ul>{b.items.map((t) => <li key={t}><span className={`ml-icon ml-icon--${b.k}`}>{b.m}</span><S fs={18} lh={1.4}>{t}</S></li>)}</ul>
        </At>
      ))}
      <At x={880} y={900} w={900} h={135} i={5} className="ml-journey">
        {d.journey.map((s, k) => (
          <div key={s.t}><S fs={13} wt={5} c="blue" mono>{`0${k + 1}`}</S><S fs={18} wt={6}>{s.t}</S><S fs={15} c="body" lh={1.35}>{s.s}</S></div>
        ))}
      </At>
      <T x={880} y={1060} w={900} fs={15} c="muted" i={6}>{d.note}</T>
    </MlBoard>
  );
}

/* ---------------------------------------------------------------
   07 STRUCTURE
   --------------------------------------------------------------- */
export const d07 = {
  eyebrow: "07 · Structure",
  heading: "Nine doors became five.",
  lead: "Every item of the old menu still has a home. Status moved to where you already look, and the rest is grouped by the job you came to do.",
  oldLabel: "Live app · 9 equal buttons",
  newLabel: "Redesign · 5 tabs",
  old: ["Locate a Medical Provider", "Pre-Approvals", "Claims", "View My Health Card", "Profile", "My Benefits", "Services", "Contact MetLife", "Questions and Concerns"],
  tabs: [
    { t: "Home", s: "Approval tracker, needs, All services" },
    { t: "Find care", s: "List, map, provider detail" },
    { t: "Card", s: "Member card, QR, coverage" },
    { t: "Requests", s: "Approvals and claims, with status" },
    { t: "Profile", s: "Your plan, settings, support" },
  ],
  ghost: "9 → 5",
};
/* Old button k goes to tab TO[k] (0 Home … 4 Profile), as in Figma. */
const TO = [1, 3, 3, 2, 4, 4, 0, 4, 4];
const TAB_Y = [427, 573, 719, 865, 1011];
export function B07({ d }: { d: typeof d07 }) {
  return (
    <MlBoard h={1200} bg="var(--ml-mist)" label="MetLife · Structure" fixed={false}>
      <T x={1240} y={880} fs={360} wt={7} lh={1} c="ghost-b" desk className="ml-ghost ml-nowrap">{d.ghost}</T>
      <Head x={140} y={165} w={1000} fs={68}>{d.heading}</Head>
      <T x={1220} y={140} w={560} fs={21} c="body" i={2}>{d.lead}</T>
      <svg className="ml-links nb-desk" viewBox="0 0 1920 1200" preserveAspectRatio="none" aria-hidden="true">
        {TO.map((t, k) => {
          const y0 = 412 + k * 78, y1 = TAB_Y[t];
          return <DrawPath key={k} i={k} d={`M 820 ${y0} C 1030 ${y0} 1030 ${y1} 1240 ${y1}`} />;
        })}
        {TO.map((_, k) => <circle key={`a${k}`} cx={820} cy={412 + k * 78} r={5} />)}
      </svg>
      <T x={300} y={345} fs={13} wt={5} c="muted" mono up i={1} desk>{d.oldLabel}</T>
      <T x={1240} y={345} fs={13} wt={5} c="blue" mono up i={1} desk>{d.newLabel}</T>
      {d.old.map((o, k) => (
        <At key={o} x={300} y={380 + k * 78} w={520} h={64} i={k} desk className="ml-old">
          <S fs={18} wt={5} c="white">{o}</S>
        </At>
      ))}
      {d.tabs.map((t, k) => (
        <At key={t.t} x={1240} y={380 + k * 146} w={520} h={104} i={k} desk className="ml-card ml-tab" style={{ "--r": 20 } as Vars}>
          <span className="ml-icon ml-icon--tint">{k + 1}</span>
          <div><S fs={24} wt={6}>{t.t}</S><S fs={16} c="body">{t.s}</S></div>
        </At>
      ))}
      {/* On a phone the two columns become one list: old item → new home. */}
      <At x={140} y={380} i={3} className="ml-map">
        {d.old.map((o, k) => (
          <div key={o}><span className="ml-t" style={{ "--fs": 16 } as Vars}>{o}</span><span className="ml-flip" aria-hidden="true">→</span><span className="ml-t" style={{ "--fs": 16 } as Vars}>{d.tabs[TO[k]].t}</span></div>
        ))}
      </At>
    </MlBoard>
  );
}

/* ---------------------------------------------------------------
   07b WIREFRAMES
   --------------------------------------------------------------- */
export const d07b = {
  eyebrow: "07b · Wireframes",
  heading: "Structure before style.",
  lead: "Greyscale wireframes of the four key screens, drawn from the final design: what comes first on each screen, before colour and imagery.",
  screens: ["Home", "Find care", "Request details", "My card"],
  altSuffix: "wireframe",
};
export function B07b({ d }: { d: typeof d07b }) {
  return (
    <MlBoard h={1200} bg="var(--ml-white)" label="MetLife · Wireframes">
      <Head x={238} y={137} w={900} fs={60} lh={1.1}>{d.heading}</Head>
      <T x={238} y={219} w={720} fs={21} c="body" i={2}>{d.lead}</T>
      <At x={238} y={400} w={1442} i={3} className="ml-wf">
        {d.screens.map((s, k) => (
          <figure key={s}>
            <Img src={pic(`wf-${k + 1}`)} alt={`${s} ${d.altSuffix}`} />
            <figcaption><S fs={20} wt={6}>{s}</S></figcaption>
          </figure>
        ))}
      </At>
    </MlBoard>
  );
}

/* ---------------------------------------------------------------
   08 HOME (Motion)
   --------------------------------------------------------------- */
export const d08 = {
  eyebrow: "08 · Home",
  heading: "Home starts with\nwhat you need.",
  lead: "The old home was nine equal buttons. Salma usually opens the app for one of three things: her card, a place to go, or an approval. So those come first.",
  before: "Before · live app home",
  points: [
    { t: "The approval you are waiting on, first", s: "A live tracker shows the stage and what happens next, so there is nothing to dig for." },
    { t: "Needs, not menus", s: "Doctor, lab, medicine and dental cover most visits. Everything else is one tap away in All services." },
    { t: "Member pass, always peeking", s: "Swipe up at reception and the QR is ready." },
    { t: "Five tabs instead of nine buttons", s: "Home, Find care, Card, Requests, Profile." },
  ],
  alt: "The redesigned Home: greeting, the live approval tracker, four needs and the member pass",
  altOld: "The live app's home: nine equal buttons",
};
const PT_Y = [330, 584, 837, 981];
const LEAD_Y = [405, 658, 888, 1032];
export function B08({ d }: { d: typeof d08 }) {
  return (
    <MlBoard h={1200} bg="var(--ml-g-light)" label="MetLife · Home">
      <Head x={140} y={185} w={534} fs={68}>{d.heading}</Head>
      <T x={140} y={351} w={520} fs={21} c="body" i={2}>{d.lead}</T>
      <T x={140} y={560} fs={13} wt={5} c="muted" mono up i={3}>{d.before}</T>
      <Pic n="home-old" i={3} alt={d.altOld} className="ml-shadow" r={24} />
      <Group x={679} y={89} w={660} h={1188} i={1}>
        <Device n="home" alt={d.alt} />
      </Group>
      {LEAD_Y.map((y) => <Wash key={y} className="ml-leader" style={{ left: `calc(1215 * var(--u))`, top: `calc(${y} * var(--u))`, width: `calc(145 * var(--u))` }} />)}
      {d.points.map((p, k) => (
        <At key={p.t} x={1360} y={PT_Y[k]} w={440} i={2 + k} className="ml-glass ml-glass--soft ml-callout ml-rtl" style={{ "--r": 24 } as Vars}>
          <Num n={k + 1} />
          <S fs={21} wt={6} lh={1.3}>{p.t}</S>
          <S fs={16} c="body" lh={1.45}>{p.s}</S>
        </At>
      ))}
      <Badge x={1129} y={108} />
    </MlBoard>
  );
}

/* ---------------------------------------------------------------
   09 FIND CARE (Motion)
   --------------------------------------------------------------- */
export const d09 = {
  eyebrow: "09 · Find care",
  heading: "A covered door in two taps.",
  lead: "Tap a need, get places your plan covers, already sorted by distance. Every search ends in a result: a list, a live map, or a clear next step.",
  steps: [
    { t: "Covered list", s: "Coverage tag and distance on every row." },
    { t: "Live map", s: "Tap a pin, the place pops up." },
    { t: "Provider", s: "Hours, call, directions, request." },
  ],
  ghost: "FIND",
  alt: "Find care: the covered list, the live map and a provider page",
};
export function B09({ d }: { d: typeof d09 }) {
  return (
    <MlBoard h={1200} bg="var(--ml-g-night)" label="MetLife · Find care" m="brand">
      <Wash className="ml-glow" style={{ ...box(700, 100, 1100, 900), background: "color-mix(in srgb, var(--ml-glow) var(--ml-a-30), transparent)" }} />
      <T x={560} y={650} fs={520} wt={7} lh={1} c="ghost-w" desk className="ml-ghost ml-nowrap">{d.ghost}</T>
      <Head x={140} y={185} w={460} fs={68} c="white">{d.heading}</Head>
      <T x={140} y={422} w={440} fs={21} c="d-body" i={2}>{d.lead}</T>
      <Group x={580} y={115} w={1316} h={1008} i={1}>
        <Device n="fc-list" alt={d.alt} />
        <Device n="fc-map" />
        <Device n="fc-provider" />
      </Group>
      {d.steps.map((s, k) => (
        <At key={s.t} x={672 + k * 392} y={1040} w={350} i={3 + k} className="ml-step">
          <Num n={k + 1} kind="white" />
          <S fs={19} wt={6} c="white">{s.t}</S>
          <S fs={16} c="d-body" lh={1.4}>{s.s}</S>
        </At>
      ))}
      <Badge x={1295} y={138} />
    </MlBoard>
  );
}

/* ---------------------------------------------------------------
   10 APPROVALS (Motion)
   --------------------------------------------------------------- */
export const d10 = {
  eyebrow: "10 · Approvals",
  heading: "Status you never have to look for.",
  lead: "A request is filled from the provider page in three choices. After that, the approval follows Salma: on Home, in Requests, and as a notification when it moves.",
  steps: ["Choose test and prescription", "Sent, with a reference", "A live timeline", "Alerts when it moves"],
  ghost: "TRACK",
  alt: "Requesting an approval, the confirmation, the live timeline and the notification",
};
export function B10({ d }: { d: typeof d10 }) {
  return (
    <MlBoard h={1200} bg="var(--ml-mist)" label="MetLife · Approvals">
      <T x={900} y={860} fs={440} wt={7} lh={1} c="ghost-b" desk className="ml-ghost ml-nowrap">{d.ghost}</T>
      <Head x={140} y={165} w={1100} fs={64}>{d.heading}</Head>
      <T x={1220} y={128} w={560} fs={21} c="body" i={2}>{d.lead}</T>
      {d.steps.map((s, k) => (
        <At key={s} x={161 + k * 420} y={350} w={338} i={k} className="ml-step ml-step--one">
          <Num n={k + 1} /><S fs={19} wt={6}>{s}</S>
        </At>
      ))}
      <Group x={101} y={386} w={1718} h={816} i={1}>
        {[1, 2, 3, 4].map((k) => <Device key={k} n={`ap-${k}`} alt={k === 1 ? d.alt : ""} />)}
      </Group>
      {[518, 938, 1358].map((x, k) => (
        <At key={x} x={x} y={742} w={44} h={44} i={2 + k} desk className="ml-arrow"><span className="ml-flip" aria-hidden="true">→</span></At>
      ))}
      <Badge x={1210} y={398} />
    </MlBoard>
  );
}

/* ---------------------------------------------------------------
   11 MEMBER CARD (Motion)
   --------------------------------------------------------------- */
export const d11 = {
  before: "Before · live app",
  beforeNote: "Card image rotated 90°",
  eyebrow: "11 · Member card",
  heading: "One tap, and the QR is ready.",
  lead: "The card peeks from the bottom of Home. Tap it and it opens full screen, upright, with the QR for the reception scanner. No menu, no turning the phone.",
  tap: "Tap · card opens with the QR",
  alt: "The member card: from Home to the full-screen card with its QR",
  altOld: "The live app's health card, shown sideways",
};
export function B11({ d }: { d: typeof d11 }) {
  return (
    <MlBoard h={1200} bg="var(--ml-g-night)" label="MetLife · Member card" m="brand">
      <Wash style={{ ...box(0, 0, 900, 1200), background: "var(--ml-g-card-stage)" }} />
      <T x={100} y={140} fs={13} wt={5} c="d-label" mono up>{d.before}</T>
      <Pic n="card-old" i={1} alt={d.altOld} r={20} />
      <T x={100} y={614} fs={15} c="d-body" i={2}>{d.beforeNote}</T>
      <Head x={100} y={805} w={700} fs={60} lh={1.1} c="white">{d.heading}</Head>
      <T x={100} y={953} w={640} fs={21} c="d-body" i={2}>{d.lead}</T>
      <Group x={920} y={125} w={978} h={1061} i={1}>
        <Device n="card-my" alt={d.alt} />
        <Device n="card-open" />
      </Group>
      <At x={1500} y={1100} w={300} h={50} i={3} className="ml-glass ml-glass--soft ml-row ml-rtl" style={{ "--r": 25, "--px": 10, "--g": 12 } as Vars}>
        <Num n="1" style={{ "--s": 30, "--is": 15 } as Vars} /><S fs={17} wt={5}>{d.tap}</S>
      </At>
      <Badge x={1689} y={228} />
    </MlBoard>
  );
}

/* ---------------------------------------------------------------
   11b THE VISIT (film)
   --------------------------------------------------------------- */
export const d11b = {
  eyebrow: "11b · The visit",
  heading: "From the door to the doctor.",
  lead: "Salma walks in, turns her phone to the receptionist, the QR is scanned and she is welcomed straight in. No paper, no searching a menu.",
};
function Film({ name }: { name: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const onScreen = useInView(ref, { amount: 0.1 });
  const near = useInView(ref, { once: true, margin: "100% 0px" });
  const reduce = useReduced();
  const poster = mAsset(`${name}-poster.webp`);
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    if (near && v.preload === "none") { v.preload = "auto"; v.load(); }
    if (onScreen) v.play().catch(() => {}); else v.pause();
  }, [onScreen, near, reduce]);
  if (reduce) return <Img className="nb-img" src={poster} alt="" />;
  return (
    <video ref={ref} className="nb-img" poster={poster} muted loop playsInline preload="none" aria-hidden="true">
      <source media="(max-width: 767px)" src={mAsset(`${name}-720.mp4`)} type="video/mp4" />
      <source media="(max-width: 1440px)" src={mAsset(`${name}-1280.mp4`)} type="video/mp4" />
      <source src={mAsset(`${name}-1920.mp4`)} type="video/mp4" />
    </video>
  );
}
export function B11b({ d }: { d: typeof d11b }) {
  return (
    <MlBoard h={1080} bg="var(--ml-night)" label="MetLife · The visit" m="dark">
      <Media focus="50% center" shades={<Wash style={{ inset: 0, background: "var(--ml-g-scrim-b)" }} />}>
        <Film name="visit" />
      </Media>
      <Head x={100} y={746} w={700} fs={60} lh={1.1} c="white">{d.heading}</Head>
      <T x={100} y={894} w={640} fs={21} c="d-body" i={2}>{d.lead}</T>
    </MlBoard>
  );
}

/* ---------------------------------------------------------------
   12 ARABIC (Motion)
   --------------------------------------------------------------- */
export const d12 = {
  en: "English · left to right",
  ar: "Arabic · right to left",
  eyebrow: "12 · Arabic",
  heading: "A full right-to-left flow.",
  lead: "Not a translation layer: all 22 screens exist in Arabic, and the prototype runs in both languages, switchable from Profile.",
  sample: "صباح الخير، سلمى",
  sampleEn: "Good morning, Salma",
  rules: [
    { t: "Layout mirrors", s: "Back buttons, chevrons, progress bars and timelines run right to left." },
    { t: "Numbers never flip", s: "IDs are written as 4471-0928 with no spaces, so they read the same in RTL." },
    { t: "Same motion, both ways", s: "Tabs, the card opening and the drawers use the same springs in both languages." },
  ],
  alt: "Home in English and in Arabic, side by side",
};
export function B12({ d }: { d: typeof d12 }) {
  return (
    <MlBoard h={1200} bg="var(--ml-white)" label="MetLife · Arabic">
      <Wash style={{ ...box(0, 0, 1140, 1200), background: "var(--ml-g-light)" }} />
      <Head x={1260} y={185} w={540} fs={60} lh={1.1}>{d.heading}</Head>
      <T x={1260} y={333} w={520} fs={21} c="body" i={2}>{d.lead}</T>
      <Group x={90} y={165} w={1000} h={924} i={1}>
        <Shot n="ar-en" alt={d.alt} />
        <Device n="ar-ar" />
      </Group>
      <Wash className="ml-mirror" style={{ ...box(569, 180, 2, 860) }} />
      <T x={150} y={1040} fs={13} wt={5} c="muted" mono up i={2} desk>{d.en}</T>
      <T x={600} y={1040} fs={13} wt={5} c="blue" mono up i={2} desk>{d.ar}</T>
      <At x={1260} y={560} w={540} i={3} className="ml-rtl" style={{ textAlign: "right" }}>
        <p className="ml-t ml-w6 ml-c-ink" dir="rtl" lang="ar" style={{ "--fs": 56, "--lh": 1.3, fontFamily: "var(--font-arabic)" } as Vars}>{d.sample}</p>
        <p className="ml-t ml-c-muted" dir="ltr" style={{ "--fs": 16, marginTop: "calc(14 * var(--u))" } as Vars}>{d.sampleEn}</p>
      </At>
      {d.rules.map((r, k) => (
        <At key={r.t} x={1260} y={740 + k * 97} w={540} i={4 + k} className="ml-rule ml-rtl">
          <Num n={k + 1} kind="grad" />
          <S fs={19} wt={6}>{r.t}</S>
          <S fs={16} c="body" lh={1.4}>{r.s}</S>
        </At>
      ))}
      <Badge x={861} y={178} />
    </MlBoard>
  );
}

/* ---------------------------------------------------------------
   13 VISUAL LANGUAGE
   --------------------------------------------------------------- */
export const d13 = {
  eyebrow: "13 · Visual language",
  heading: "One tile, one gradient, one rhythm.",
  lead: "The whole app is built from a few decisions repeated everywhere. That is what makes 44 screens feel like one product.",
  slabLabel: "Brand gradient · 135°",
  blue: "Blue", navy: "Navy",
  tileLabel: "Need tile · used by every card and input",
  tileTitle: "Lab test", tileSub: "Covered · 12 nearby",
  tileSpecs: ["Radius 20 · stroke 1px #E6EBF2 inside · no shadow", "Icon square 44 · radius 12 · #EAF3FC", "Padding 12 for tiles and inputs, 16 for big cards"],
  btnLabel: "Buttons · height 48 · radius 16",
  btnPrimary: "Request approval", btnGhost: "Back to home",
  typeLabel: "Type · Inter · shown at 140%",
  type: [
    { k: "26 · Semi Bold", t: "Good morning, Salma" },
    { k: "22 · Semi Bold", t: "Find care" },
    { k: "16 · Semi Bold", t: "Meridian Scan" },
    { k: "14 · Regular", t: "Medical laboratory · 1.2 km · Open now" },
  ],
  rhythmLabel: "Spacing rhythm",
  rhythm: [{ n: "20", t: "Side padding" }, { n: "18", t: "Between sections" }, { n: "14", t: "Label to content" }, { n: "12", t: "Between cards" }],
  accentLabel: "Accent · used sparingly",
  accent: "Gold #E8B34A · plan badge only",
};
/* Type specimens at 140% of the app's sizes, as Figma shows them. */
const TYPE_FS = [36.4, 30.8, 22.4, 19.6];
const RHYTHM = [{ x: 140, s: 80 }, { x: 255, s: 72 }, { x: 401, s: 56 }, { x: 537, s: 48 }];
export function B13({ d }: { d: typeof d13 }) {
  return (
    <MlBoard h={1200} bg="var(--ml-white)" label="MetLife · Visual language" fixed={false}>
      <Head x={140} y={165} w={620} fs={60} lh={1.1}>{d.heading}</Head>
      <T x={140} y={313} w={560} fs={21} c="body" i={2}>{d.lead}</T>
      <At x={1000} y={120} w={780} h={440} i={1} className="ml-slab">
        <S fs={13} c="d-lead" mono up>{d.slabLabel}</S>
        <div><S fs={32} wt={6} c="white">{d.blue}</S><S fs={16} c="d-lead" mono>#0067BF</S></div>
        <div><S fs={32} wt={6} c="white">{d.navy}</S><S fs={16} c="d-lead" mono>#0B2E5C</S></div>
      </At>
      <T x={140} y={560} fs={13} wt={5} c="muted" mono up i={1}>{d.tileLabel}</T>
      <At x={140} y={593} w={360} i={2} className="ml-tile">
        <span className="ml-icon ml-icon--tint">+</span>
        <div><S fs={16} wt={6}>{d.tileTitle}</S><S fs={13} c="body">{d.tileSub}</S></div>
      </At>
      <At x={140} y={679} w={420} i={3} style={{ display: "flex", flexDirection: "column", gap: "calc(8 * var(--u))" }}>
        {d.tileSpecs.map((s) => <S key={s} fs={14} c="body" mono>{s}</S>)}
      </At>
      <T x={580} y={560} fs={13} wt={5} c="muted" mono up i={1}>{d.btnLabel}</T>
      <At x={580} y={592} w={340} i={2} style={{ display: "flex", flexDirection: "column", gap: "calc(16 * var(--u))" }}>
        <span className="ml-btn ml-btn--primary">{d.btnPrimary}</span>
        <span className="ml-btn ml-btn--ghost">{d.btnGhost}</span>
      </At>
      <T x={1000} y={620} fs={13} wt={5} c="muted" mono up i={2}>{d.typeLabel}</T>
      <At x={1000} y={651} w={780} i={3} className="ml-type">
        {d.type.map((t, k) => (
          <FragmentRow key={t.k} k={t.k}><S fs={TYPE_FS[k]} wt={k < 3 ? 6 : 4} lh={1.25}>{t.t}</S></FragmentRow>
        ))}
      </At>
      <T x={140} y={900} fs={13} wt={5} c="muted" mono up i={1}>{d.rhythmLabel}</T>
      <At x={140} y={935} w={560} i={2} className="ml-rhythm" style={{ gap: 0 }}>
        {d.rhythm.map((r, k) => (
          <div key={r.n} style={{ width: k < 3 ? `calc(${RHYTHM[k + 1].x - RHYTHM[k].x} * var(--u))` : "auto" }}>
            <span className="ml-sq" style={{ width: `calc(${RHYTHM[k].s} * var(--u))`, height: `calc(${RHYTHM[k].s} * var(--u))`, marginTop: `calc(${80 - RHYTHM[k].s} * var(--u))` }} />
            <S fs={22} wt={6} c="blue">{r.n}</S>
            <S fs={14} c="body">{r.t}</S>
          </div>
        ))}
      </At>
      <T x={1000} y={960} fs={13} wt={5} c="muted" mono up i={1}>{d.accentLabel}</T>
      <At x={1000} y={990} i={2} className="ml-row" style={{ "--px": 0, "--g": 14 } as Vars}>
        <span className="ml-swatch" /><S fs={16} c="body">{d.accent}</S>
      </At>
    </MlBoard>
  );
}
const FragmentRow = ({ k, children }: { k: string; children: ReactNode }) => (
  <><S fs={13} c="muted" mono>{k}</S>{children}</>
);

/* ---------------------------------------------------------------
   14 VALIDATION
   --------------------------------------------------------------- */
export const d14 = {
  eyebrow: "14 · Validation",
  heading: "7+ taps became 2.",
  lead: "Counted step by step on the live app screens and on the v2 prototype. It is a design check, not a user test.",
  head: ["Task", "Live app", "Redesign"],
  rows: [
    { t: "Sign in", a: "Type each time", as: "Username and password every time, unless Touch ID is switched on in a hidden toggle", b: "0 typing", bs: "Face ID or fingerprint after the first sign-in" },
    { t: "Show the card at reception", a: "3 taps + turn", as: "Menu, health card, your name, then turn the phone for a sideways image", b: "1 tap", bs: "Tap the card on Home, QR ready" },
    { t: "Find a covered lab nearby", a: "7+ taps", as: "Offline prompt, category, speciality, radius, search, often No Results", b: "2 taps", bs: "Lab test tile, covered list or map, provider" },
    { t: "Check an approval", a: "3–4 taps", as: "Menu, Pre-Approvals, status, the request. No alerts", b: "0 taps", bs: "Tracker on Home plus a notification" },
    { t: "Request a new approval", a: "Long form", as: "Long form: email, country code, mobile, provider name, files", b: "3 choices", bs: "From the provider page: test, prescription, who it is for" },
  ],
  nextLabel: "Next",
  next: ["Usability test with members on these five tasks", "Coverage & benefits screen", "Family members (dependents)"],
};
export function B14({ d }: { d: typeof d14 }) {
  return (
    <MlBoard h={1200} bg="var(--ml-g-light)" label="MetLife · Validation" fixed={false}>
      <Head x={140} y={165} w={1100} fs={64}>{d.heading}</Head>
      <T x={1260} y={128} w={520} fs={21} c="body" i={2}>{d.lead}</T>
      <At x={140} y={330} w={1640} h={703} i={3} className="ml-table">
        <div className="ml-table__row ml-table__head">
          {d.head.map((h) => <S key={h} fs={13} c="muted" mono up>{h}</S>)}
        </div>
        {d.rows.map((r) => (
          <div key={r.t} className="ml-table__row">
            <S fs={22} wt={6}>{r.t}</S>
            <span className="ml-pill ml-pill--old">{r.a}</span>
            <S fs={17} c="body" lh={1.45}>{r.as}</S>
            <span className="ml-pill ml-pill--new">{r.b}</span>
            <S fs={17} c="ink" lh={1.45}>{r.bs}</S>
          </div>
        ))}
      </At>
      <At x={140} y={1100} i={4} className="ml-next">
        <S fs={13} wt={5} c="blue" mono up>{d.nextLabel}</S>
        {d.next.map((n) => <S key={n} fs={15} wt={5}>{n}</S>)}
      </At>
    </MlBoard>
  );
}

/* ---------------------------------------------------------------
   15 THANK YOU
   --------------------------------------------------------------- */
export const d15 = {
  eyebrow: "15 · Thank you",
  heading: "Thank you.",
  name: "Mohab Hany · Senior Product Designer",
  site: "mohabhany.com",
  disclaimer: DISCLAIMER,
  alt: "The redesigned Home on a tilted iPhone",
};
export function B15({ d }: { d: typeof d15 }) {
  return (
    <MlBoard h={1200} bg="var(--ml-g-night)" label="MetLife · Thank you" m="brand">
      <Wash className="ml-glow" style={{ ...box(1000, 100, 1100, 1000), background: "color-mix(in srgb, var(--ml-glow) var(--ml-a-30), transparent)" }} />
      <T x={140} y={375} fs={150} wt={6} lh={1} ls={-0.04} c="white" as="h2" i={1} className="ml-nowrap">{d.heading}</T>
      <T x={140} y={553} fs={24} wt={5} c="white" i={2}>{d.name}</T>
      <At x={140} y={610} i={3}>
        <a className="ml-t ml-mono ml-c-d-sky" href="https://mohabhany.com" style={{ "--fs": 18, textDecoration: "none" } as Vars} dir="ltr">{d.site}</a>
      </At>
      <Group x={1166} y={133} w={643} h={1023} i={1}>
        <Shot n="thanks-phone" alt={d.alt} />
      </Group>
      <T x={140} y={1090} w={700} fs={14} c="d-fine" i={4}>{d.disclaimer}</T>
    </MlBoard>
  );
}
