"use client";

/* ============================================================
   NAWY BOARDS — THE KIT
   The pieces every board is built from. A board places these at the
   coordinates of its Figma frame; the kit decides how they look and
   how they arrive. See styles/nawy-boards.css for the tokens.
   ============================================================ */

import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { BOARD, DURATION, EASE_OUT } from "@/lib/motion";

/** Reduced motion, read only after the page has hydrated. The server
    cannot know the visitor's setting, so the first render must be the
    animated one on both sides or React throws the markup away. */
export function useReduced() {
  const pref = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!pref;
}

/** Every Nawy asset lives here. New file name for every changed asset:
    /uploads is served immutable. */
/* nawy-cs2: the files were recompressed, and /uploads is cached as
   immutable, so new bytes need a new address. */
export const asset = (name: string) => `/uploads/nawy-cs2/${name}`;

/* ---------------------------------------------------------------
   LOADING ORDER. The first boards of a study load with the page, so the
   loading screen (which waits for the page's load event) lifts only once
   they are on screen. Boards further down load lazily, and BoardRun lets
   them all start once the visitor is in, while they read the top.
   --------------------------------------------------------------- */
export const LazyContext = createContext(false);
type ImgProps = React.ImgHTMLAttributes<HTMLImageElement>;
export function Img(props: ImgProps) {
  const lazy = useContext(LazyContext);
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img decoding="async" {...props} loading={lazy ? "lazy" : "eager"} />;
}

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** An item's place in its board's arrival sequence, for the CSS
    arrivals (.nb-pop, .nb-wipe, icon tiles). */
export const seq = (n: number) => ({ "--nb-seq": n }) as Vars;

/** Figma coordinates, as the custom properties .nb-at reads. */
export function pos(x: number, y: number, w?: number, h?: number): Vars {
  const s: Vars = { "--x": x, "--y": y };
  if (w != null) s["--w"] = w;
  if (h != null) s["--h"] = h;
  return s;
}

/* ---------------------------------------------------------------
   ARRIVAL WATCH. One scroll check for every item waiting to arrive: an
   item arrives once its top (plus `amount` of its height) is above the
   trigger line, 10% up from the bottom of the window, and stays arrived.
   Unlike an IntersectionObserver, an item the page jumped past (a fast
   flick, a reload half way down, the viewer opening on a later slide)
   counts as arrived instead of staying hidden for ever. Scrolls of any
   element are caught (capture), so the slide viewer works too.
   --------------------------------------------------------------- */
type Waiting = { el: Element; amount: number; fire: () => void };
const waiting = new Set<Waiting>();
let queued = false;
function checkArrivals() {
  queued = false;
  const line = window.innerHeight * (1 - BOARD.line);
  for (const w of waiting) {
    const r = w.el.getBoundingClientRect();
    if (r.top + r.height * w.amount <= line) { waiting.delete(w); w.fire(); }
  }
  if (!waiting.size) {
    document.removeEventListener("scroll", queueCheck, { capture: true });
    window.removeEventListener("resize", queueCheck);
  }
}
function queueCheck() { if (!queued) { queued = true; requestAnimationFrame(checkArrivals); } }
export function watchArrival(el: Element, fire: () => void, amount = 0) {
  const w = { el, amount, fire };
  if (!waiting.size) {
    document.addEventListener("scroll", queueCheck, { capture: true, passive: true });
    window.addEventListener("resize", queueCheck, { passive: true });
  }
  waiting.add(w);
  queueCheck();
  return () => { waiting.delete(w); };
}
/** True once the element has arrived (see watchArrival). */
export function useSeen(ref: React.RefObject<Element | null>, amount = 0) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    return watchArrival(el, () => setSeen(true), amount);
  }, [ref, amount, seen]);
  return seen;
}

/* ---------------------------------------------------------------
   BOARD — the stage. One Figma frame, 1920 wide, `h` tall.
   --------------------------------------------------------------- */
export function Board({ h, bg, children, label }: {
  h: number; bg: string; children: ReactNode; label?: string;
}) {
  /* The CSS arrivals (icons popping, lines drawing) start one by one:
     each gets data-in when it is itself well on screen, not when the
     board first shows. See "Arrivals" in nawy-boards-parts.css. */
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = root.querySelectorAll<HTMLElement>(".nb-icon-tile, .nb-appicon, .nb-pop, .nb-wipe");
    const stops = Array.from(items, (el) => watchArrival(el, () => el.setAttribute("data-in", "")));
    return () => stops.forEach((stop) => stop());
  }, []);
  return (
    <section ref={ref} className="nb nb-board" aria-label={label}>
      <div className="nb-stage" style={{ "--bh": h, "--bg": bg } as Vars}>
        {children}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
   LOOP — a silent background film in place of a still. The still is
   its poster and what reduced motion sees; the film plays only while
   the board is on screen.
   --------------------------------------------------------------- */
/* A film in two sizes: 720 for a phone (about a quarter of the bytes),
   1280 above. H.264 only: AV1 came out larger on this footage. preload="none": nothing is fetched until it is near the screen. */
export function Loop({ name }: { name: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const onScreen = useInView(ref, { amount: 0.1 });
  const near = useInView(ref, { once: true, margin: "100% 0px" });
  const reduce = useReduced();
  const poster = asset(`${name}-poster.webp`);
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    if (near && v.preload === "none") { v.preload = "auto"; v.load(); }
    if (onScreen) v.play().catch(() => {}); else v.pause();
  }, [onScreen, near, reduce]);
  if (reduce) return <Img className="nb-img" src={poster} alt="" />;
  const phone = "(max-width: 767px)";
  return (
    <video ref={ref} className="nb-img" poster={poster}
           muted loop playsInline preload="none" aria-hidden="true">
      <source media={phone} src={asset(`${name}-720.mp4`)} type="video/mp4" />
      <source src={asset(`${name}-1280.mp4`)} type="video/mp4" />
    </video>
  );
}

/* ---------------------------------------------------------------
   AT — anything placed at Figma coordinates, arriving on scroll.
   `i` is its place in the board's sequence. `rise={false}` for things
   that are part of the ground rather than arrivals on it.
   --------------------------------------------------------------- */
type AtProps = {
  x: number; y: number; w?: number; h?: number;
  i?: number; rise?: boolean;
  className?: string; style?: CSSProperties;
  as?: "div" | "p" | "h2" | "h3" | "span";
  children?: ReactNode;
  /** Hidden below 768 when it only makes sense at full size. */
  desk?: boolean;
};

/* The trigger for an arrival is a 1px mark at the item's own resting
   top-left, never the moving item itself: an item that starts lower, near
   the bottom of a panel that clips, has no visible area to observe and
   would never arrive. */
function useArrival(i: number) {
  const mark = useRef<HTMLSpanElement>(null);
  const seen = useSeen(mark);
  return {
    mark,
    motionProps: {
      initial: { opacity: 0, y: BOARD.distance },
      animate: seen ? { opacity: 1, y: 0 } : { opacity: 0, y: BOARD.distance },
      transition: { duration: DURATION.slow, ease: EASE_OUT, delay: i * BOARD.stagger },
    },
  };
}
const Mark = ({ r, x, y }: { r: React.RefObject<HTMLSpanElement | null>; x: number; y: number }) =>
  <span ref={r} className="nb-mark" style={pos(x, y)} aria-hidden="true" />;

export function At({ x, y, w, h, i = 0, rise = true, className = "", style, as = "div", children, desk }: AtProps) {
  const reduce = useReduced();
  const Tag = motion[as];
  const { mark, motionProps } = useArrival(i);
  const cls = `nb-at ${desk ? "nb-desk " : ""}${className}`;
  const s = { ...pos(x, y, w, h), ...style };
  /* A plain element, not the motion one, so nothing is left at the
     hidden starting state when motion is off. */
  if (!rise || reduce) { const Plain = as; return <Plain className={cls} style={s}>{children}</Plain>; }
  return (
    <>
      <Mark r={mark} x={x} y={y} />
      <Tag className={cls} style={s} {...motionProps}>{children}</Tag>
    </>
  );
}
export function Fig({ x, y, fw, fh, i = 0, rise = true, children, className = "", desk }: {
  x: number; y: number; fw: number; fh: number; i?: number; rise?: boolean;
  children: ReactNode; className?: string; desk?: boolean;
}) {
  const reduce = useReduced();
  const { mark, motionProps } = useArrival(i);
  const s = { "--x": x, "--y": y, "--fw": fw, "--fh": fh } as Vars;
  const cls = `nb-fig ${desk ? "nb-desk " : ""}${className}`;
  if (!rise || reduce) return <div className={cls} style={s}>{children}</div>;
  return (
    <>
      <Mark r={mark} x={x} y={y} />
      <motion.div className={cls} style={s} {...motionProps}>{children}</motion.div>
    </>
  );
}

/* ---------------------------------------------------------------
   HEADER — the eyebrow, the two-line heading and the paragraph that
   open almost every board, at their Figma positions.
   --------------------------------------------------------------- */
export type Heading = [string, string];
export function Header({ eyebrow, heading, lead, tone = "light", top = 120, first, second,
  headingW, leadY, leadX = 1300, leadW = 500, leadClass = "", eyebrowClass, headingClass = "" }: {
  eyebrow: string; heading: Heading; lead?: string;
  /** light: soft grey line then navy. dark: teal then white. */
  tone?: "light" | "dark";
  top?: number;
  /** Override the colour class of either heading line. */
  first?: string; second?: string;
  headingW?: number; leadY?: number; leadX?: number; leadW?: number; leadClass?: string;
  eyebrowClass?: string;
  /** Extra classes on the heading, e.g. nb-track-none for the Sahel boards. */
  headingClass?: string;
}) {
  const dark = tone === "dark";
  return (
    <>
      <At x={120} y={top} as="p" className={`nb-eyebrow ${eyebrowClass ?? (dark ? "nb-teal" : "")}`}>{eyebrow}</At>
      <At x={120} y={top + 40} w={headingW} as="h2" i={1}
          className={`nb-display ${headingW ? "" : "nb-nowrap"} ${headingClass}`}>
        <span className={first ?? (dark ? "nb-teal" : "nb-muted")}>{heading[0]}</span>
        <span className={second ?? (dark ? "nb-white" : "")}>{heading[1]}</span>
      </At>
      {lead && (
        <At x={leadX} y={leadY ?? top + 48} w={leadW} as="p" i={2}
            className={`nb-lead ${dark ? "nb-on-dark-body" : ""} ${leadClass}`}>{lead}</At>
      )}
    </>
  );
}

/* ---------------------------------------------------------------
   DEVICES — from the Figma Device/* symbols.
   `w` is the device's width in the parent's units; placement comes
   from the wrapper the board puts it in.
   --------------------------------------------------------------- */
export function Phone({ src, alt = "" }: { src: string; alt?: string }) {
  return (
    <div className="nb-dev nb-phone">
      <div className="nb-phone__band" />
      <div className="nb-phone__bezel" />
      <div className="nb-phone__screen"><Img src={src} alt={alt} /></div>
      <div className="nb-phone__island" />
      <div className="nb-phone__glass" />
      <div className="nb-phone__btn nb-phone__btn--1" />
      <div className="nb-phone__btn nb-phone__btn--2" />
      <div className="nb-phone__btn nb-phone__btn--3" />
      <div className="nb-phone__btn nb-phone__btn--4" />
    </div>
  );
}

export function Laptop({ src, alt = "" }: { src: string; alt?: string }) {
  return (
    <div className="nb-dev nb-laptop">
      <div className="nb-laptop__lid" />
      <div className="nb-laptop__screen"><Img src={src} alt={alt} /></div>
      <div className="nb-laptop__notch" />
      <div className="nb-laptop__glass" />
      <div className="nb-laptop__base" />
      <div className="nb-laptop__opening" />
    </div>
  );
}

export function Tablet({ src, alt = "" }: { src: string; alt?: string }) {
  return (
    <div className="nb-dev nb-tablet">
      <div className="nb-tablet__edge" />
      <div className="nb-tablet__bezel" />
      <div className="nb-tablet__screen"><Img src={src} alt={alt} /></div>
      <Img className="nb-tablet__cam" src={asset("ipad-camera.svg")} alt="" />
      <div className="nb-tablet__glass" />
    </div>
  );
}

/** A device at Figma coordinates, optionally rotated about its centre.
    The bounding box Figma reports for a rotated device is the rotated
    one; pass the device's own left/top (unrotated) here. */
export function Placed({ x, y, w, rotate, children, i, rise, desk }: {
  x: number; y: number; w: number; rotate?: number; children: ReactNode;
  i?: number; rise?: boolean; desk?: boolean;
}) {
  return (
    <At x={x} y={y} w={w} i={i} rise={rise} desk={desk}>
      <div style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}>{children}</div>
    </At>
  );
}

/* ---------------------------------------------------------------
   NUMBERS
   --------------------------------------------------------------- */

/** "58%", "$35bn", "4 KM", "78.5%" → counts the number, keeps the rest. */
export function CountUp({ value, className, play, delay = 0, duration = BOARD.count }: {
  value: string; className?: string;
  /** Start from a parent's sequence instead of on scroll. */
  play?: boolean; delay?: number; duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useSeen(ref, 0.5);
  const inView = play ?? seen;
  const reduce = useReduced();
  const m = value.match(/^(\D*?)(\d+(?:[.,]\d+)?)(.*)$/s);
  const [shown, setShown] = useState(m && !reduce ? `${m[1]}0${m[3]}` : value);

  useEffect(() => {
    if (!m || reduce) { setShown(value); return; }
    if (!inView) return;
    const target = parseFloat(m[2].replace(",", "."));
    const decimals = (m[2].split(/[.,]/)[1] ?? "").length;
    const controls = animate(0, target, {
      duration, delay, ease: EASE_OUT,
      onUpdate: (v) => setShown(`${m[1]}${v.toFixed(decimals)}${m[3]}`),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, reduce]);

  /* The final value is what a screen reader hears, never the count. */
  return (
    <span ref={ref} className={className} dir="auto">
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

/** A bar that fills from the inline start. */
export function Bar({ className = "", style, i = 0 }: { className?: string; style?: CSSProperties; i?: number }) {
  const reduce = useReduced();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref, 0.5);
  if (reduce) return <div className={`nb-bar ${className}`} style={style} />;
  return (
    <motion.div
      ref={ref}
      className={`nb-bar ${className}`}
      style={style}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: seen ? 1 : 0 }}
      transition={{ duration: BOARD.count, ease: EASE_OUT, delay: i * BOARD.stagger }}
    />
  );
}

/** An SVG path that draws itself. Same props as <path>. */
export function DrawPath({ i = 0, ...p }: React.SVGProps<SVGPathElement> & { i?: number }) {
  const reduce = useReduced();
  const ref = useRef<SVGPathElement>(null);
  const seen = useSeen(ref, 0.3);
  if (reduce) return <path {...p} />;
  const { d, stroke, strokeWidth, strokeLinecap, strokeLinejoin, fill } = p;
  return (
    <motion.path
      ref={ref}
      d={d} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap={strokeLinecap}
      strokeLinejoin={strokeLinejoin} fill={fill}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={seen ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
      transition={{ duration: DURATION.slow, ease: EASE_OUT, delay: i * BOARD.stagger }}
    />
  );
}
