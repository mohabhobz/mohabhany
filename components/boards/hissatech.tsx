"use client";

/* ============================================================
   HISSATECH BOARDS
   The 13 boards of the Hissatech website case study, placed at the
   coordinates of the Figma "Case Study" page (file
   JjqwJWXsqnck4jh7csDr68). Built on the board kit; Hissatech's type
   and colour come from styles/hissatech-boards.css via the .hs scope.
   Words live in the d* objects so the Arabic file can replace them.
   ============================================================ */

import { animate, motion, useInView } from "motion/react";
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { BOARD, DURATION, EASE_OUT } from "@/lib/motion";
import { At, Board, CountUp, DrawPath, Img, useReduced, useSeen } from "./kit";

/* New folder name for every changed asset: /uploads is served immutable. */
const hAsset = (name: string) => `/uploads/hissatech-cs1/${name}`;

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/* ---------------------------------------------------------------
   PIECES
   --------------------------------------------------------------- */
function HsBoard({ h, bg, label, children, fixed, mDark }: {
  h: number; bg: string; label: string; children: ReactNode; fixed?: boolean;
  /** On a phone the photo moves above the text, so white text needs a dark board. */
  mDark?: boolean;
}) {
  /* fixed: the board keeps its left-to-right composition in Arabic too,
     because the photo cannot be mirrored (its screen carries real text). */
  return <div className={`hs ${fixed ? "hs--fixed" : ""} ${mDark ? "hs--m-dark" : ""}`}><Board h={h} bg={bg} label={label}>{children}</Board></div>;
}

/** Text at Figma coordinates: size, weight, line height, colour. */
function T({ x, y, w, fs, wt = 4, lh, c = "night", i = 0, as = "p", className = "", children, desk }: {
  x: number; y: number; w?: number; fs: number; wt?: 3 | 4 | 5 | 6 | 7; lh?: number; c?: string;
  i?: number; as?: "p" | "h2" | "h3" | "div" | "span"; className?: string; children: ReactNode; desk?: boolean;
}) {
  const style = { "--fs": fs, ...(lh ? { "--lh": lh } : {}) } as Vars;
  return (
    <At x={x} y={y} w={w} i={i} as={as} desk={desk} style={style}
        className={`hs-t hs-w${wt} hs-c-${c} ${className}`}>{children}</At>
  );
}

/** A picture at Figma coordinates, rounded by r (Figma px). */
function Pic({ x, y, w, h, src, r = 0, i = 0, className = "", alt = "", desk }: {
  x: number; y: number; w: number; h: number; src: string; r?: number; i?: number;
  className?: string; alt?: string; desk?: boolean;
}) {
  return (
    <At x={x} y={y} w={w} h={h} i={i} desk={desk} className={`hs-pic ${className}`}
        style={{ "--r": r, "--ar": `${w} / ${h}` } as Vars}>
      <Img src={hAsset(src)} alt={alt} />
    </At>
  );
}

/** A photo or film behind part of the board. First block on a phone. */
function Media({ x = 0, w = 1920, h, children, shades, focus }: {
  x?: number; w?: number; h?: number; children: ReactNode; shades?: ReactNode; focus?: string;
}) {
  return (
    <div className={`nb-layer nb-m-media ${h ? "hs-ph--h" : ""}`}
         style={{ ...(focus ? { "--nb-m-focus": focus } : {}), ...(h ? { bottom: "auto", height: `calc(${h} * var(--u))` } : {}) } as Vars}>
      <div className={`hs-ph ${h ? "hs-ph--h" : ""}`} style={{ "--x": x, "--w": w, ...(h ? { "--h": h } : {}) } as Vars}>
        {children}
      </div>
      {shades}
    </div>
  );
}
const Shade = ({ style }: { style: CSSProperties }) => <div className="hs-shade" style={style} aria-hidden="true" />;

/** A silent background film. Plays only on screen; poster for reduced motion. */
function HLoop({ name }: { name: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const onScreen = useInView(ref, { amount: 0.1 });
  const near = useInView(ref, { once: true, margin: "100% 0px" });
  const reduce = useReduced();
  const poster = hAsset(`${name}-poster.webp`);
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    if (near && v.preload === "none") { v.preload = "auto"; v.load(); }
    if (onScreen) v.play().catch(() => {}); else v.pause();
  }, [onScreen, near, reduce]);
  if (reduce) return <Img className="nb-img" src={poster} alt="" />;
  return (
    <video ref={ref} className="nb-img" poster={poster} muted loop playsInline preload="none" aria-hidden="true">
      <source media="(max-width: 767px)" src={hAsset(`${name}-720.mp4`)} type="video/mp4" />
      <source src={hAsset(`${name}-1280.mp4`)} type="video/mp4" />
    </video>
  );
}

/** "SAR 10,000,000" counts up, keeping its grouping. */
function Sum({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useSeen(ref, 0.5);
  const reduce = useReduced();
  const m = value.match(/^(\D*?)(\d[\d,]*)(.*)$/s);
  const [shown, setShown] = useState(m && !reduce ? `${m[1]}0${m[3]}` : value);
  useEffect(() => {
    if (!m || reduce) { setShown(value); return; }
    if (!seen) return;
    const target = parseInt(m[2].replace(/,/g, ""), 10);
    const c = animate(0, target, {
      duration: BOARD.count, ease: EASE_OUT,
      onUpdate: (v) => setShown(`${m[1]}${Math.round(v).toLocaleString("en-US")}${m[3]}`),
    });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, value, reduce]);
  return (
    <span ref={ref} className={className} dir="ltr">
      <span aria-hidden="true">{shown}</span><span className="sr-only">{value}</span>
    </span>
  );
}

/** Grows up from its base once its row is on screen. */
function Grow({ i = 0, play, className, style, children }: {
  i?: number; play: boolean; className: string; style: Vars; children: ReactNode;
}) {
  const reduce = useReduced();
  if (reduce) return <div className={className} style={style}>{children}</div>;
  return (
    <motion.div className={className} style={style}
      initial={{ scaleY: 0 }} animate={{ scaleY: play ? 1 : 0 }}
      transition={{ duration: DURATION.slow * 1.5, ease: EASE_OUT, delay: i * BOARD.stagger }}>
      <motion.div style={{ display: "contents" }}>{children}</motion.div>
    </motion.div>
  );
}

const icon = (n: string) => hAsset(`${n}.svg`);

/* ---------------------------------------------------------------
   01 COVER
   --------------------------------------------------------------- */
export const d01 = {
  heading: "A share of a building,\nas concrete as a deed.",
  sub: "Designing the website for Hissatech, fractional real estate in Saudi Arabia. Arabic first, built to earn the download.",
  meta: [
    { k: "Role", v: "Senior Product Designer" },
    { k: "Period", v: "Dec 2025 – Jan 2026" },
    { k: "Scope", v: "Website · Arabic + English" },
  ],
  alt: "A man at a desk in a Riyadh office, the Hissatech website open on his screen",
};
export function B01({ d }: { d: typeof d01 }) {
  return (
    <HsBoard h={1080} bg="var(--hs-night)" label="Hissatech · Cover" fixed>
      <Media focus="58% center" shades={
        <Shade style={{ inset: 0, background: "linear-gradient(to var(--hs-to, right), var(--hs-night), transparent 52%)" }} />
      }>
        <Img className="nb-img" src={hAsset("01-cover.webp")} alt={d.alt} />
      </Media>
      <Pic x={140} y={129} w={263} h={76} src="logo-white.webp" className="hs-pic--contain hs-logo" alt="Hissatech" />
      <T x={140} y={441} w={687} fs={66} wt={7} lh={1.08} c="white" as="h2" i={1}>{d.heading}</T>
      <T x={140} y={619} w={640} fs={24} c="w75" i={2}>{d.sub}</T>
      <At x={140} y={927} i={3} className="hs-meta">
        {d.meta.map((m) => (
          <div key={m.k}>
            <span className="hs-t hs-c-w55" style={{ "--fs": 15 } as Vars}>{m.k}</span>
            <span className="hs-t hs-w6 hs-c-white" style={{ "--fs": 18 } as Vars}>{m.v}</span>
          </div>
        ))}
      </At>
    </HsBoard>
  );
}

/* ---------------------------------------------------------------
   02 THE PROBLEM
   --------------------------------------------------------------- */
export const d02 = {
  eyebrow: "THE PROBLEM",
  heading: "The site has to earn a download before the product can earn a customer.",
  lead: "In Saudi Arabia real estate is trusted physically: you see it, you hold the deed, you know the street. Fractional ownership breaks all three. Every section of the site had to close part of that gap.",
  was: "Traditional", now: "Fractional",
  gaps: [
    { a: "You see the building", b: "A building you may never visit", icon: "i-building" },
    { a: "You hold the deed", b: "A certificate for a share", icon: "i-deed" },
    { a: "You know the street", b: "A share, not a front door", icon: "i-pin" },
  ],
  alt: "A Riyadh street of residential buildings",
};
export function B02({ d }: { d: typeof d02 }) {
  return (
    <HsBoard h={1200} bg="var(--hs-sand)" label="Hissatech · The problem">
      <Media x={0} w={900}><Img className="nb-img" src={hAsset("02-street.webp")} alt={d.alt} /></Media>
      <T x={1020} y={116} fs={15} wt={6} c="signal">{d.eyebrow}</T>
      <T x={1020} y={156} w={760} fs={56} wt={7} lh={1.12} as="h2" i={1}>{d.heading}</T>
      <T x={1020} y={456} w={740} fs={21} c="mineral" i={2}>{d.lead}</T>
      {d.gaps.map((g, k) => (
        <At key={g.a} x={1020} y={666 + k * 146} w={760} h={126} i={3 + k} className="hs-gap">
          <span className="hs-tile" style={{ background: "var(--hs-haze)" }}><img src={icon(g.icon)} alt="" /></span>
          <div>
            <span className="hs-t hs-c-sage" style={{ "--fs": 14 } as Vars}>{d.was}</span>
            <span className="hs-t hs-w6" style={{ "--fs": 22, "--lh": 1.3 } as Vars}>{g.a}</span>
          </div>
          <img className="hs-gap__arrow hs-flip" src={icon("i-arrow-green")} alt="" />
          <div>
            <span className="hs-t hs-c-sage" style={{ "--fs": 14 } as Vars}>{d.now}</span>
            <span className="hs-t hs-w6 hs-c-signal" style={{ "--fs": 19, "--lh": 1.3 } as Vars}>{g.b}</span>
          </div>
        </At>
      ))}
    </HsBoard>
  );
}

/* ---------------------------------------------------------------
   03 HOW VISITORS ARRIVE
   --------------------------------------------------------------- */
export const d03 = {
  eyebrow: "HOW VISITORS ARRIVE",
  heading: "Nothing committed yet, and a big ask ahead.",
  body: "A visitor lands having committed nothing. The ask is to install a financial app and put money into something they have never heard of.",
  steps: [
    { n: "01", t: "Arrive", note: "Nothing committed" },
    { n: "02", t: "Understand", note: "On the website" },
    { n: "03", t: "Install", note: "The app, to invest" },
  ],
};
export function B03({ d }: { d: typeof d03 }) {
  return (
    <HsBoard h={1080} bg="var(--hs-night)" label="Hissatech · How visitors arrive">
      <Media shades={<>
        <Shade style={{ inset: 0, background: "linear-gradient(to var(--hs-to, right), color-mix(in srgb, var(--hs-night) 55%, transparent), transparent 60%)" }} />
        <Shade style={{ insetInline: 0, bottom: 0, height: "30%", background: "linear-gradient(to bottom, transparent, color-mix(in srgb, var(--hs-night) 45%, transparent))" }} />
      </>}>
        <HLoop name="03-cafe" />
      </Media>
      <At x={139} y={170} w={680} h={740} i={0} className="hs-glass hs-panel">
        <span className="hs-t hs-w6 hs-c-lime" style={{ "--fs": 15 } as Vars}>{d.eyebrow}</span>
        <h2 className="hs-t hs-w7 hs-c-white" style={{ "--fs": 46, "--lh": 1.12, marginTop: "calc(16 * var(--u))" } as Vars}>{d.heading}</h2>
        <p className="hs-t hs-c-w80" style={{ "--fs": 19, marginTop: "calc(26 * var(--u))" } as Vars}>{d.body}</p>
        <div className="hs-steps">
          {d.steps.map((s) => (
            <div key={s.n} className="hs-step">
              <span className="hs-t hs-w6 hs-c-lime" style={{ "--fs": 16 } as Vars}>{s.n}</span>
              <span className="hs-t hs-w6 hs-c-white" style={{ "--fs": 22 } as Vars}>{s.t}</span>
              <span className="hs-t hs-c-w70" style={{ "--fs": 16 } as Vars}>{s.note}</span>
            </div>
          ))}
        </div>
      </At>
    </HsBoard>
  );
}

/* ---------------------------------------------------------------
   04 BEFORE AND AFTER
   --------------------------------------------------------------- */
export const d04 = {
  eyebrow: "What was there before",
  heading: "The old site asserted trust. It did not show it.",
  lead: "It listed opportunities and said the company was licensed. Sixteen FAQ entries sat on the landing page in place of an argument.",
  before: "Before · the previous site, Internet Archive, Nov 2025",
  after: "After · the site as delivered",
  stats: [
    { k: "FAQ on the landing page", from: "16", to: "4" },
    { k: "Partners shown, by name", from: "0", to: "5" },
    { k: "Founders, with photos", from: "0", to: "4" },
  ],
  foot: "Also new on the landing page: a return calculator, how a share is made, and the Sharia ruling with the scholar named.",
  altBefore: "The previous Hissatech landing page",
  altAfter: "The new Hissatech landing page",
};
export function B04({ d }: { d: typeof d04 }) {
  return (
    <HsBoard h={1300} bg="var(--hs-haze)" label="Hissatech · Before and after">
      <T x={140} y={140} fs={20} wt={5} c="sage">{d.eyebrow}</T>
      <T x={140} y={180} w={900} fs={60} wt={7} lh={1.1} as="h2" i={1}>{d.heading}</T>
      <T x={1100} y={196} w={680} fs={22} lh={1.55} c="slate" i={2}>{d.lead}</T>
      <T x={140} y={430} fs={18} wt={6} c="sage" i={3}>{d.before}</T>
      <Pic x={140} y={470} w={780} h={470} r={18} src="04-before.webp" className="hs-shadow" alt={d.altBefore} i={4} />
      <T x={1000} y={430} fs={18} wt={6} c="signal" i={3}>{d.after}</T>
      <Pic x={1000} y={470} w={780} h={470} r={18} src="04-after.webp" className="hs-shadow" alt={d.altAfter} i={5} />
      {d.stats.map((s, k) => (
        <At key={s.k} x={140 + k * 560} y={1000} w={520} h={180} i={k} className="hs-card hs-stat">
          <span className="hs-t hs-c-sage" style={{ "--fs": 17 } as Vars}>{s.k}</span>
          <span className="hs-stat__nums">
            <span className="hs-t hs-w3 hs-c-ash" style={{ "--fs": 64, "--lh": 1 } as Vars}>{s.from}</span>
            <img className="hs-flip" src={icon("i-arrow-grey")} alt="" />
            <CountUp value={s.to} className="hs-t hs-w7" />
          </span>
        </At>
      ))}
      <T x={140} y={1210} fs={18} c="mineral" i={3}>{d.foot}</T>
    </HsBoard>
  );
}

/* ---------------------------------------------------------------
   05 THE ARITHMETIC
   --------------------------------------------------------------- */
export const d05 = {
  eyebrow: "MAKING THE ABSTRACT CONCRETE",
  heading: "Show the arithmetic, not the concept.",
  sum: [
    { v: "SAR 10,000,000", k: "Property value" },
    { v: "÷ 10,000", k: "Shares" },
    { v: "= SAR 1,000", k: "Per share" },
  ],
  invest: "You invest SAR 10,000",
  own: "You own 1% of the property, and 1% of its rent. One worked example does what three paragraphs of definition cannot.",
  live: "On the live site",
  alt: "The worked example on the Hissatech website",
};
export function B05({ d }: { d: typeof d05 }) {
  return (
    <HsBoard h={1200} bg="var(--hs-night)" label="Hissatech · The arithmetic">
      <Media x={860} w={1060} shades={
        <Shade style={{ top: 0, bottom: 0, insetInlineStart: "calc(860 * var(--u))", width: "calc(420 * var(--u))", background: "linear-gradient(to var(--hs-to, right), var(--hs-night), transparent)" }} />
      }>
        <HLoop name="05-cubes" />
      </Media>
      <T x={140} y={150} fs={15} wt={6} c="lime">{d.eyebrow}</T>
      <T x={140} y={190} w={700} fs={60} wt={7} lh={1.1} c="white" as="h2" i={1}>{d.heading}</T>
      <At x={140} y={420} i={2} className="hs-sum">
        {d.sum.map((s) => (
          <div key={s.k}>
            <span className="hs-t hs-w6 hs-c-white hs-nowrap" style={{ "--fs": 64, "--lh": 1.15 } as Vars}><Sum value={s.v} /></span>
            <span className="hs-t hs-c-w55" style={{ "--fs": 17 } as Vars}>{s.k}</span>
          </div>
        ))}
      </At>
      <At x={140} y={830} w={640} h={200} i={3} className="hs-lime-card">
        <span className="hs-t hs-w7 hs-c-night" style={{ "--fs": 34, "--lh": 1.2 } as Vars}>{d.invest}</span>
        <span className="hs-t hs-c-night" style={{ "--fs": 18 } as Vars}>{d.own}</span>
      </At>
      <T x={1240} y={566} fs={16} wt={6} c="white" i={2}>{d.live}</T>
      <Pic x={1240} y={600} w={560} h={516} r={28} src="05-example.webp" alt={d.alt} i={3} />
    </HsBoard>
  );
}

/* ---------------------------------------------------------------
   06 HOW A SHARE IS MADE
   --------------------------------------------------------------- */
export const d06 = {
  eyebrow: "HOW A SHARE IS MADE",
  heading: "A page of its own for an unfamiliar idea.",
  body: "The old site never explained tokenization. Now a building becomes shares, step by step, before anyone is asked to buy one.",
  altPage: "The Tokenization page of the Hissatech website",
  altSteps: "The four steps of fractional investing, as shown on the site",
  altPhoto: "An architectural model of a building divided into shares",
};
export function B06({ d }: { d: typeof d06 }) {
  return (
    <HsBoard h={1862} bg="var(--hs-haze)" label="Hissatech · How a share is made" mDark>
      <Media h={1040} shades={
        <Shade style={{ inset: 0, background: "linear-gradient(to var(--hs-to, right), color-mix(in srgb, var(--hs-night) 55%, transparent), transparent 70%)" }} />
      }>
        <Img className="nb-img" src={hAsset("06-model.webp")} alt={d.altPhoto} />
      </Media>
      <At x={140} y={140} w={560} h={420} i={0} className="hs-glass hs-panel" style={{ padding: "calc(44 * var(--u)) calc(40 * var(--u))" }}>
        <span className="hs-t hs-w6 hs-c-lime" style={{ "--fs": 15 } as Vars}>{d.eyebrow}</span>
        <h2 className="hs-t hs-w7 hs-c-white" style={{ "--fs": 42, "--lh": 1.12, marginTop: "calc(14 * var(--u))" } as Vars}>{d.heading}</h2>
        <p className="hs-t hs-c-w82" style={{ "--fs": 18, marginTop: "calc(24 * var(--u))" } as Vars}>{d.body}</p>
      </At>
      <Pic x={780} y={300} w={1060} h={640} r={18} src="06-tokenization.webp" className="hs-shadow" alt={d.altPage} i={1} />
      <Pic x={168} y={1100} w={1584} h={642} r={28} src="06-steps.webp" className="hs-card" alt={d.altSteps} i={0} />
    </HsBoard>
  );
}

/* ---------------------------------------------------------------
   07 THE CALCULATOR
   --------------------------------------------------------------- */
export const d07 = {
  eyebrow: "THE CALCULATOR",
  heading: "Answering the question before it is asked.",
  body: "Every visitor arrives asking what they would actually earn. The calculator sits on the landing page, on the section's own soft green light, and answers in riyals.",
  states: ["Default", "Calculating", "Result"],
  alt: "A couple working out their return together",
  altState: "The return calculator, state:",
};
export function B07({ d }: { d: typeof d07 }) {
  const files = ["07-default.webp", "07-calculating.webp", "07-result.webp"];
  return (
    <HsBoard h={1160} bg="var(--hs-haze)" label="Hissatech · The calculator">
      <T x={140} y={150} fs={15} wt={6} c="signal">{d.eyebrow}</T>
      <T x={140} y={190} w={700} fs={56} wt={7} lh={1.12} as="h2" i={1}>{d.heading}</T>
      <T x={140} y={400} w={660} fs={20} c="mineral" i={2}>{d.body}</T>
      <Pic x={900} y={120} w={880} h={495} r={28} src="07-couple.webp" alt={d.alt} i={1} />
      {d.states.map((s, k) => (
        <Fragment key={s}>
          <Pic x={140 + k * 557} y={720} w={526} h={260} r={18} src={files[k]} className="hs-card" alt={`${d.altState} ${s}`} i={k} />
          <T x={140 + k * 557} y={1000} fs={20} wt={6} i={k}>{s}</T>
        </Fragment>
      ))}
    </HsBoard>
  );
}

/* ---------------------------------------------------------------
   08 TRUST YOU CAN CHECK
   --------------------------------------------------------------- */
export const d08 = {
  eyebrow: "TRUST AS A DESIGN MATERIAL",
  heading: "Credibility you can check.",
  body: "A badge that says \"secure\" proves nothing. Each claim on the site points at something a visitor can verify: a named scholar, a named regulator, named partners, real founders.",
  cards: [
    { t: "Sharia ruling, named", b: "Reviewed by Sheikh Prof. Dr. Yousef Al-Shubaily.", icon: "i-scale" },
    { t: "Regulator, named", b: "Inside the REGA sandbox, explained in full.", icon: "i-shield" },
    { t: "Partners, named", b: "Mada, Nafath, REGA, Arab National Bank, Lean.", icon: "i-handshake" },
    { t: "Founders, named", b: "Four founders, with photographs and biographies.", icon: "i-people" },
  ],
  live: "On the live site",
  altPhoto: "An investor holding a share certificate",
  altFounders: "The founders section of the Hissatech website",
  altRega: "The REGA sandbox section of the Hissatech website",
};
export function B08({ d }: { d: typeof d08 }) {
  return (
    <HsBoard h={1760} bg="var(--hs-haze)" label="Hissatech · Trust you can check" mDark>
      <Media h={780} shades={
        <Shade style={{ inset: 0, background: "linear-gradient(to var(--hs-to, right), color-mix(in srgb, var(--hs-night) 85%, transparent) 20%, transparent 70%)" }} />
      }>
        <Img className="nb-img" src={hAsset("08-cert.webp")} alt={d.altPhoto} />
      </Media>
      <T x={140} y={200} fs={15} wt={6} c="lime">{d.eyebrow}</T>
      <T x={140} y={240} w={760} fs={64} wt={7} lh={1.1} c="white" as="h2" i={1}>{d.heading}</T>
      <T x={140} y={420} w={640} fs={20} c="w82" i={2}>{d.body}</T>
      {d.cards.map((c, k) => (
        <At key={c.t} x={140 + k * 416} y={700} w={392} h={330} i={k} className="hs-trust">
          <span className="hs-tile" style={{ "--s": 68, "--tr": 20, "--i": 36, background: "var(--hs-night)" } as Vars}><img src={icon(c.icon)} alt="" /></span>
          <h3 className="hs-t hs-w7 hs-c-white" style={{ "--fs": 26, "--lh": 1.25 } as Vars}>{c.t}</h3>
          <p className="hs-t hs-c-ash" style={{ "--fs": 19 } as Vars}>{c.b}</p>
        </At>
      ))}
      <T x={140} y={1076} fs={16} wt={6} c="sage">{d.live}</T>
      <Pic x={140} y={1110} w={1000} h={541} r={24} src="08-founders.webp" className="hs-card" alt={d.altFounders} i={0} />
      <Pic x={1180} y={1110} w={600} h={391} r={24} src="08-rega.webp" alt={d.altRega} i={1} />
    </HsBoard>
  );
}

/* ---------------------------------------------------------------
   09 ARABIC FIRST
   --------------------------------------------------------------- */
export const d09 = {
  eyebrow: "ARABIC FIRST",
  heading: "Built right to left, not flipped.",
  body: "Arabic is the original. Layout, navigation, forms and numbers were designed for it first, and the English site is the mirror, not the other way round.",
  ar: "Arabic · the original", en: "English · the mirror",
  altPhoto: "A woman reading the Arabic Hissatech site on a tablet",
  altAr: "The Arabic landing page", altEn: "The English landing page",
};
export function B09({ d }: { d: typeof d09 }) {
  return (
    <HsBoard h={1300} bg="var(--hs-sand)" label="Hissatech · Arabic first">
      <Media x={0} w={900}><Img className="nb-img" src={hAsset("09-ipad.webp")} alt={d.altPhoto} /></Media>
      <T x={1000} y={150} fs={15} wt={6} c="signal">{d.eyebrow}</T>
      <T x={1000} y={190} w={780} fs={56} wt={7} lh={1.12} as="h2" i={1}>{d.heading}</T>
      <T x={1000} y={300} w={700} fs={20} c="mineral" i={2}>{d.body}</T>
      <Pic x={1000} y={540} w={432} h={443} r={10} src="09-ar.webp" className="hs-shadow" alt={d.altAr} i={0} />
      <T x={1000} y={1003} fs={18} wt={6} i={0}>{d.ar}</T>
      <Pic x={1450} y={540} w={432} h={443} r={10} src="09-en.webp" className="hs-shadow" alt={d.altEn} i={1} />
      <T x={1450} y={1003} fs={18} wt={6} c="sage" i={1}>{d.en}</T>
    </HsBoard>
  );
}

/* ---------------------------------------------------------------
   10 USER FLOW
   --------------------------------------------------------------- */
export const d10 = {
  eyebrow: "User flow",
  heading: "From a first visit to an installed app.",
  steps: [
    { t: "Arrive", subs: [] as string[] },
    { t: "Landing page", subs: [] as string[] },
    { t: "Understand", subs: ["Worked example", "How a share is made"] },
    { t: "Decide", subs: ["Return calculator", "Sharia ruling", "REGA sandbox", "Partners, founders"] },
    { t: "Install the app", subs: ["App Store", "Google Play"] },
  ],
  alt: "A hand holding a phone with the Hissatech investment calculator",
};
export function B10({ d }: { d: typeof d10 }) {
  const tree = useRef<HTMLDivElement>(null);
  const seen = useSeen(tree, 0.2);
  const reduce = useReduced();
  const show = (k: number) => reduce ? {} : {
    initial: { opacity: 0, scale: 0.9 },
    animate: seen ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 },
    transition: { duration: DURATION.base, ease: EASE_OUT, delay: k * BOARD.stagger },
  };
  /* Paths in tree pixels (1160 x 560). Each main node draws before its
     branches, branches one after the other. */
  let seq = 0;
  const parts: ReactNode[] = [];
  d.steps.forEach((s, k) => {
    const x = k * 236;
    parts.push(
      <motion.div key={`m${k}`} className="hs-flow hs-flow--main" {...show(seq++)}
        style={{ insetInlineStart: `calc(${x} * var(--u))`, top: "calc(20 * var(--u))" }}>{s.t}</motion.div>);
    s.subs.forEach((t, j) => {
      parts.push(
        <motion.div key={`s${k}${j}`} className="hs-flow hs-flow--sub" {...show(seq++)}
          style={{ insetInlineStart: `calc(${x + 50} * var(--u))`, top: `calc(${130 + j * 78} * var(--u))` }}>{t}</motion.div>);
    });
  });
  return (
    <HsBoard h={1200} bg="var(--hs-haze)" label="Hissatech · User flow" fixed>
      <Pic x={25} y={25} w={1271} h={1175} src="10-hand.webp" className="hs-pic--contain" alt={d.alt} />
      <T x={693} y={158} fs={20} wt={5} c="sage">{d.eyebrow}</T>
      <T x={693} y={202} fs={56} wt={7} lh={1.1} as="h2" i={1} className="hs-nowrap">{d.heading}</T>
      <At x={693} y={352} w={1160} h={560} desk rise={false}>
        <div ref={tree} style={{ position: "absolute", inset: 0 }}>
          <svg className="hs-flow-svg" viewBox="0 0 1160 560" fill="none" aria-hidden="true">
            {d.steps.slice(0, -1).map((_, k) => (
              <DrawPath key={`c${k}`} i={k * 2} d={`M${k * 236 + 206} 54 H${k * 236 + 236}`} stroke="var(--hs-ash)" strokeWidth={2} />
            ))}
            {d.steps.map((s, k) => s.subs.length > 0 && (
              <DrawPath key={`b${k}`} i={k * 2 + 1} stroke="var(--hs-ash)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                d={`M${k * 236 + 28} 88 V${130 + (s.subs.length - 1) * 78 + 28} ` +
                  s.subs.map((_, j) => `M${k * 236 + 28} ${158 + j * 78} H${k * 236 + 50}`).join(" ")} />
            ))}
          </svg>
          {parts}
        </div>
      </At>
      <At x={693} y={352} className="hs-flowlist" i={2}>
        <ol>
          {d.steps.map((s, k) => (
            <li key={s.t}>
              {k > 0 && <svg viewBox="0 0 16 32" aria-hidden="true"><path d="M8 2v26M3 23l5 5 5-5" /></svg>}
              <span className="hs-flow hs-flow--main">{s.t}</span>
              {s.subs.length > 0 && (
                <span className="hs-flowlist__opts">{s.subs.map((t) => <span key={t} className="hs-flow hs-flow--sub">{t}</span>)}</span>
              )}
            </li>
          ))}
        </ol>
      </At>
    </HsBoard>
  );
}

/* ---------------------------------------------------------------
   11 VISUAL LANGUAGE
   --------------------------------------------------------------- */
export const d11 = {
  eyebrow: "VISUAL LANGUAGE",
  heading: "Calm greens, one typeface,\nand one soft glow.",
  font: "IBM Plex Sans",
  fontNote: "One family carries both the Arabic and the English site, so the two read in the same voice.",
  weights: ["Light", "Regular", "Medium", "SemiBold", "Bold"],
  scale: [
    "Own a share in carefully selected",
    "How to start invest with Hissatech?",
    "Receive your income every month",
    "Track your returns clearly and receive monthly payouts through one simple platform.",
    "Hissatech Company is under the Real Estate General Authority SandBox.",
  ],
  glow: "Light Grade",
  glowNote: "The soft glow behind the hero and the calculator.\nComponents sit on it as they do on the site.",
  download: "Download app", calculate: "Calculate",
  colours: [
    { n: "Cod Gray", hex: "#151515", role: "Body text" },
    { n: "Tom Thumb", hex: "#314D3A", role: "Dark bands, headings" },
    { n: "Mineral Green", hex: "#3B5046", role: "Buttons, links" },
    { n: "Corduroy", hex: "#62736B", role: "Secondary text, icons" },
    { n: "Signal green", hex: "#569C16", role: "Growth arrows, ticks" },
    { n: "Powder Ash", hex: "#C2C9C6", role: "Muted text, borders" },
    { n: "Black Haze", hex: "#F2F4F3", role: "Section backgrounds" },
    { n: "White", hex: "#FFFFFF", role: "Cards, page" },
  ],
};
const SCALE = [[48, 7], [34, 7], [20, 7], [16, 4], [12, 4]] as const;
const TOWER_BG = ["--hs-cod", "--hs-tom", "--hs-mineral", "--hs-corduroy", "--hs-signal", "--hs-ash", "--hs-haze", "--hs-white"];
export function B11({ d }: { d: typeof d11 }) {
  const wref = useRef<HTMLDivElement>(null);
  const wseen = useSeen(wref, 0.3);
  const tref = useRef<HTMLDivElement>(null);
  const tseen = useSeen(tref, 0.2);
  return (
    <HsBoard h={1500} bg="var(--hs-cod)" label="Hissatech · Visual language">
      <div className="nb-layer nb-desk" aria-hidden="true">
        <div className="hs-motif nb-at" style={{ "--x": 1180, "--y": -260, "--w": 260, "--h": 900, opacity: 0.55 } as Vars} />
        <div className="hs-motif nb-at" style={{ "--x": 1520, "--y": -200, "--w": 220, "--h": 760, opacity: 0.35 } as Vars} />
        <div className="hs-motif nb-at" style={{ "--x": -120, "--y": 1100, "--w": 300, "--h": 900, opacity: 0.3 } as Vars} />
      </div>
      <T x={140} y={140} fs={16} wt={6} c="signal">{d.eyebrow}</T>
      <T x={140} y={176} w={900} fs={64} wt={7} lh={1.1} c="white" as="h2" i={1} className="hs-pre">{d.heading}</T>
      <T x={134} y={380} fs={112} wt={7} lh={1.2} c="white" i={2} className="hs-nowrap">{d.font}</T>
      <T x={140} y={530} w={640} fs={20} c="ash" i={3}>{d.fontNote}</T>
      <At x={140} y={660} h={170} rise={false} className="hs-weights">
        <div ref={wref} style={{ display: "contents" }} />
        {d.weights.map((w, k) => (
          <Grow key={w} i={k} play={wseen} className="hs-weight"
                style={{ "--bh": 130 + 30 * k, "--o": `${5 + 3.5 * k}%` } as Vars}>
            <span className={`hs-t hs-c-white hs-w${k + 3}`} style={{ "--fs": 44, "--lh": 1 } as Vars}>Ag</span>
            <span className="hs-t hs-c-ash" style={{ "--fs": 14 } as Vars}>{w}</span>
          </Grow>
        ))}
      </At>
      <At x={1000} y={360} w={780} i={2} className="hs-scale">
        {d.scale.map((s, k) => (
          <div key={k}>
            <span className="hs-t hs-c-corduroy" style={{ "--fs": 14 } as Vars} dir="ltr">{SCALE[k][0]} / {SCALE[k][1] === 7 ? "Bold" : "Regular"}</span>
            <span className={`hs-t hs-c-white hs-w${SCALE[k][1]}`} style={{ "--fs": SCALE[k][0], "--lh": 1.25 } as Vars} dir="ltr">{s}</span>
          </div>
        ))}
      </At>
      <At x={140} y={880} w={1640} h={220} i={0} className="hs-glow">
        <span className="hs-glow__light" aria-hidden="true" />
        <div>
          <p className="hs-t hs-w7 hs-c-tom" style={{ "--fs": 28, "--lh": 1.3 } as Vars}>{d.glow}</p>
          <p className="hs-t hs-c-slate hs-pre" style={{ "--fs": 16, marginTop: "calc(8 * var(--u))" } as Vars}>{d.glowNote}</p>
        </div>
        <div className="hs-glow__parts">
          <img src={hAsset("11-badges.webp")} alt="App Store and Google Play badges" />
          <span className="hs-btn hs-btn--sm">{d.download}</span>
          <span className="hs-btn hs-btn--lg">{d.calculate}</span>
        </div>
      </At>
      <At x={140} y={1170} w={1640} h={330} rise={false} className="hs-towers">
        <div ref={tref} style={{ display: "contents" }} />
        {d.colours.map((c, k) => {
          const dark = k < 5;
          return (
            <Grow key={c.hex} i={k} play={tseen} className="hs-tower"
                  style={{ "--th": 330 - 22 * k, background: `var(${TOWER_BG[k]})` } as Vars}>
              <span className={`hs-t hs-w6 ${dark ? "hs-c-white" : "hs-c-night"}`} style={{ "--fs": 18 } as Vars}>{c.n}</span>
              <span className={`hs-t ${dark ? "hs-c-w70" : "hs-c-corduroy"}`} style={{ "--fs": 14 } as Vars} dir="ltr">{c.hex}</span>
              <span className={`hs-t ${dark ? "hs-c-w70" : "hs-c-corduroy"}`} style={{ "--fs": 14 } as Vars}>{c.role}</span>
            </Grow>
          );
        })}
      </At>
    </HsBoard>
  );
}

/* ---------------------------------------------------------------
   12 OUTCOME
   --------------------------------------------------------------- */
export const d12 = {
  eyebrow: "OUTCOME",
  heading: "What shipped, and what I would build first next time.",
  cards: [
    { t: "Live in Arabic and English", b: "hissatech.sa, Arabic as the original, English as the mirror.", icon: "s-globe" },
    { t: "A return calculator on the landing page", b: "The question everyone arrives with, answered before the download.", icon: "s-calc" },
    { t: "A page that explains how a share is made", b: "Tokenization shown as steps and one worked sum.", icon: "s-lines" },
    { t: "Trust you can check, by name", b: "The Sharia scholar, the regulator, five partners, four founders.", icon: "s-shield" },
  ],
  quote: "The calculator was the most useful thing on the page and the last thing we built. It should have been the first.",
  quoteLabel: "Reflection",
  note: "No usage numbers were shared for this project, so this page reports what shipped rather than inventing results.",
};
export function B12({ d }: { d: typeof d12 }) {
  return (
    <HsBoard h={1180} bg="var(--hs-night)" label="Hissatech · Outcome">
      <T x={140} y={150} fs={15} wt={6} c="lime">{d.eyebrow}</T>
      <T x={140} y={190} w={900} fs={60} wt={7} lh={1.1} c="white" as="h2" i={1}>{d.heading}</T>
      {d.cards.map((c, k) => (
        <At key={c.t} x={140 + (k % 2) * 500} y={480 + Math.floor(k / 2) * 200} w={470} h={172} i={k} className="hs-ship">
          <span className="hs-tile" style={{ "--s": 52, "--tr": 14, "--i": 26, background: "var(--hs-lime)" } as Vars}><img src={icon(c.icon)} alt="" /></span>
          <span className="hs-t hs-w6 hs-c-white" style={{ "--fs": 20, "--lh": 1.3 } as Vars}>{c.t}</span>
          <span className="hs-t hs-c-w65" style={{ "--fs": 15, "--lh": 1.4 } as Vars}>{c.b}</span>
        </At>
      ))}
      <At x={1180} y={480} w={600} h={372} i={2} className="hs-quote">
        <img src={icon("i-quote")} alt="" />
        <p className="hs-t hs-w6 hs-c-night" style={{ "--fs": 28, "--lh": 1.35 } as Vars}>{d.quote}</p>
        <span className="hs-t hs-c-night" style={{ "--fs": 15, opacity: 0.7 } as Vars}>{d.quoteLabel}</span>
      </At>
      <T x={140} y={1000} fs={16} c="w50" i={3}>{d.note}</T>
    </HsBoard>
  );
}

/* ---------------------------------------------------------------
   13 THANK YOU
   --------------------------------------------------------------- */
export const d13 = { thanks: "Thank you", site: "hissatech.sa" };
export function B13({ d }: { d: typeof d13 }) {
  return (
    <HsBoard h={1080} bg="var(--hs-night)" label="Hissatech · Thank you">
      <Media shades={<Shade style={{ inset: 0, background: "color-mix(in srgb, var(--hs-night) 55%, transparent)" }} />}>
        <HLoop name="13-aerial" />
      </Media>
      <Pic x={810} y={380} w={300} h={87} src="logo-white.webp" className="hs-pic--contain hs-logo" alt="Hissatech" />
      <T x={0} y={560} w={1920} fs={96} wt={7} lh={1.2} c="white" className="hs-center" i={1}>{d.thanks}</T>
      <At x={0} y={700} w={1920} i={2} className="hs-t hs-c-ash hs-center" style={{ "--fs": 24 } as Vars}>
        <a className="hs-link" href="https://hissatech.sa/en" target="_blank" rel="noopener noreferrer"
           onClick={(e) => e.stopPropagation()}>{d.site}</a>
      </At>
    </HsBoard>
  );
}
