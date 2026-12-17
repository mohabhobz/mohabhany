"use client";

/* ============================================================
   DESIGNBAG BOARDS
   The 20 boards of the Designbag case study (direction A of the Figma
   story, file mg8TMjq2DPqRJXZ4EkYXXO), plus the tool walkthrough film.
   Each board is drawn from its layer list in designbag-layers.ts:
   - words are live text at their Figma place, size and colour;
   - everything else is a picture exported from Figma at 2x, with its
     own words laid back over it as live text;
   - connectors are drawn as lines that draw themselves.
   A cluster is a set of layers that only reads together (the flow, the
   ramp of tiles, the ring of the mark): it is one composite, so on a
   phone it scales as one picture while the words around it reflow.
   Type and colour come from styles/designbag-boards.css (.db scope).
   ============================================================ */

import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { BOARD } from "@/lib/motion";
import { EASE_OUT } from "@/lib/motion";
import { At, Board, DrawPath, Fig, Img, useReduced, useSeen, watchArrival } from "./kit";
import { dbFonts } from "./designbag-fonts";
import { DB } from "./designbag-layers";

/* New folder name for every changed asset: /uploads is served immutable. */
const pic = (k: string) => `/uploads/designbag-cs1/${k}.webp`;

type Vars = CSSProperties & Record<`--${string}`, string | number>;
type Run = [string, string, number, number];
export type Txt = {
  t: 1; x: number; y: number; w: number; fs: number; f: string; wt: number; c: string;
  lh?: number; ls?: number; al?: "C" | "R" | "J"; nw?: 1; s: string | Run[];
};
export type Pic = {
  k: string; n: string; x: number; y: number; w: number; h: number;
  /** Background blur of a glass card, its corner radius and its box inside the picture. */
  bb?: number; r?: number; bx?: [number, number, number, number];
  op?: number; kids?: Txt[];
  /** Terminal: lines type in one after the other. */
  type?: 1; ring?: 1; grow?: 1;
};
export type Line = { v: 1; x: number; y: number; w: number; h: number; d: string; sw: number; c: string };
export type Item = Txt | Pic | Line;
export type DbBoardData = { n: string; slug: string; label: string; h: number; bg: string; items: Item[] };

const isText = (i: Item): i is Txt => "t" in i;
const isLine = (i: Item): i is Line => "v" in i;

/** "0a0b19/66" → #0a0b19a8 */
function col(c: string) {
  const [hex, a] = c.split("/");
  if (!a) return `#${hex}`;
  return `#${hex}${Math.round(+a * 2.55).toString(16).padStart(2, "0")}`;
}
const FAMILY: Record<string, string> = { o: "db-o", m: "db-m", a: "db-a", Inter: "db-i" };

/* ---------------------------------------------------------------
   CLUSTERS AND DESKTOP-ONLY LAYERS, per board
   --------------------------------------------------------------- */
type Cluster = { r: [number, number, number, number]; texts?: boolean };
const CLUSTERS: Record<string, Cluster[]> = {
  "05": [{ r: [620, 480, 680, 310] }],
  "06": [{ r: [548, 430, 1232, 724] }],
  "07": [{ r: [870, 110, 1030, 1000], texts: true }],
  "14": [{ r: [250, 510, 620, 620] }],
  "17": [{ r: [20, 410, 1880, 890] }],
};
/** Ground and ornament: drawn on desktop, left out of a phone's column. */
const DESK = /^(glow|scrim|bottom scrim|mark watermark|Rectangle|Ellipse|icon|rivet|cursor)/;
/** Ground: never rises, it is already there. */
const GROUND = /^(glow|scrim|bottom scrim|mark watermark|IMG db_)/;

const inRect = (r: Cluster["r"], i: { x: number; y: number; w?: number; h?: number }) => {
  const cx = i.x + (i.w ?? 0) / 2, cy = i.y + (("h" in i && i.h) || 0) / 2;
  return cx >= r[0] && cx <= r[0] + r[2] && cy >= r[1] && cy <= r[1] + r[3];
};

/* ---------------------------------------------------------------
   WORDS
   --------------------------------------------------------------- */
const COUNT = /^\d{1,3}%?$/;

/** A number that counts up once it is on screen. */
function Count({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useSeen(ref, 0.5);
  const reduce = useReduced();
  const m = value.match(/^(\d+)(.*)$/);
  const [shown, setShown] = useState(m && !reduce ? `0${m[2]}` : value);
  useEffect(() => {
    if (!m || reduce) { setShown(value); return; }
    if (!seen) return;
    const c = animate(0, +m[1], { duration: BOARD.count, ease: EASE_OUT, onUpdate: (v) => setShown(`${Math.round(v)}${m[2]}`) });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, value, reduce]);
  return <span ref={ref}><span aria-hidden="true">{shown}</span><span className="sr-only">{value}</span></span>;
}

function Words({ tx }: { tx: Txt }) {
  if (typeof tx.s !== "string") {
    return <>{tx.s.map(([s, c, w], i) => <span key={i} style={{ color: col(c), fontWeight: w }}>{s}</span>)}</>;
  }
  if (tx.fs >= 34 && COUNT.test(tx.s)) return <Count value={tx.s} />;
  /* Tracked Arabic: the browser keeps the joins that tracking breaks in
     Figma, so the letters are set apart by hand to show the damage. */
  if (tx.f === "a" && (tx.ls ?? 0) > 0.1) return <>{Array.from(tx.s).join("\u200C")}</>;
  return <>{tx.s}</>;
}

function textStyle(tx: Txt, x: number, y: number): Vars {
  const s: Vars = {
    "--x": x, "--y": y, "--fs": tx.fs, color: col(tx.c), fontWeight: tx.wt,
    ...(tx.lh ? { "--lh": tx.lh } : {}),
    ...(tx.ls ? { "--ls": `${tx.ls}em` } : {}),
  };
  if (!tx.nw || tx.al) s["--w"] = tx.w;
  return s;
}
const textClass = (tx: Txt) =>
  `db-t ${FAMILY[tx.f] ?? "db-o"} ${tx.nw ? "db-nw" : ""} ${tx.al === "C" ? "db-c" : tx.al === "R" ? "db-r" : ""} ${tx.fs >= 60 ? "db-xl" : tx.fs >= 30 ? "db-l" : ""} ${typeof tx.s === "string" && /[؀-ۿ]/.test(tx.s) ? "db-ar" : ""}`;

/** A word layer inside a picture or cluster, in that composite's units. */
function Kid({ tx, dx = 0, dy = 0, seq = 0, line }: { tx: Txt; dx?: number; dy?: number; seq?: number; line?: number }) {
  const style = textStyle(tx, tx.x - dx, tx.y - dy);
  if (line != null) style["--nb-seq"] = line;
  else style["--db-seq"] = seq;
  return <div className={`db-k ${textClass(tx)} ${line != null ? "nb-wipe" : "db-in"}`} style={style}><span><Words tx={tx} /></span></div>;
}

/* ---------------------------------------------------------------
   PICTURES
   --------------------------------------------------------------- */
/** A picture with its glass, words and arrivals, at (x, y) inside its
    composite. Its words arrive after it, one after the other. */
function Shot({ p, x, y, seq = 0, pop }: { p: Pic; x: number; y: number; seq?: number; pop?: boolean }) {
  const style = { "--x": x, "--y": y, "--w": p.w, "--h": p.h, ...(p.op ? { opacity: p.op } : {}), "--nb-seq": seq } as Vars;
  return (
    <div className={`db-shot ${pop ? "nb-pop" : ""} ${p.grow ? "nb-wipe" : ""}`} style={style}>
      {p.bb && p.bx && (
        <div className="db-glass" aria-hidden="true"
             style={{ "--x": p.bx[0], "--y": p.bx[1], "--w": p.bx[2], "--h": p.bx[3], "--r": p.r ?? 0, "--bb": p.bb } as Vars} />
      )}
      <Img className="db-img" src={pic(p.k)} alt="" />
      {p.kids?.map((k, i) => <Kid key={i} tx={k} seq={seq + 1 + Math.min(i, 8) * 0.25} line={p.type && i > 0 ? i : undefined} />)}
    </div>
  );
}

/** Connectors inside a composite of w × h, offset by (ox, oy). */
function Lines({ lines, w, h, ox = 0, oy = 0 }: { lines: Line[]; w: number; h: number; ox?: number; oy?: number }) {
  if (!lines.length) return null;
  return (
    <svg className="db-lines" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      {lines.map((l, i) => (
        <g key={i} transform={`translate(${l.x - ox} ${l.y - oy})`}>
          <DrawPath i={i} d={l.d} stroke={col(l.c)} strokeWidth={l.sw} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      ))}
    </svg>
  );
}

/* ---------------------------------------------------------------
   THE BOARD
   --------------------------------------------------------------- */
function useInArrivals(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = root.querySelectorAll<HTMLElement>(".db-in");
    const stops = Array.from(items, (el) => watchArrival(el, () => el.setAttribute("data-in", "")));
    return () => stops.forEach((s) => s());
  }, [ref]);
}

export function DbScope({ children, n }: { children: ReactNode; n: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useInArrivals(ref);
  return <div ref={ref} className={`db db--${n} ${dbFonts}`}>{children}</div>;
}

export function DbBoard({ d }: { d: DbBoardData }) {
  const clusters = CLUSTERS[d.n] ?? [];
  const home = (i: Item) => {
    if (isText(i)) return clusters.findIndex((c) => c.texts && i.fs <= 20 && inRect(c.r, i));
    return clusters.findIndex((c) => inRect(c.r, i));
  };
  const out: ReactNode[] = [];
  const freeLines: Line[] = [];
  const done = new Set<number>();
  let seq = 0;

  d.items.forEach((it, idx) => {
    const ci = home(it);
    if (ci >= 0) {
      if (done.has(ci)) return;
      done.add(ci);
      const c = clusters[ci];
      const [cx, cy, cw, ch] = c.r;
      const members = d.items.filter((m) => home(m) === ci);
      let k = 0;
      out.push(
        <Fig key={`c${ci}`} x={cx} y={cy} fw={cw} fh={ch} i={seq++} className="db-cluster">
          {members.map((m, j) => {
            if (isLine(m)) return null;
            if (isText(m)) return <Kid key={j} tx={m} dx={cx} dy={cy} seq={k++ * 0.5} />;
            return <Shot key={j} p={m} x={m.x - cx} y={m.y - cy} seq={k++ * (m.ring ? 0.6 : 0.35)} pop={!!m.ring} />;
          })}
          <Lines lines={members.filter(isLine)} w={cw} h={ch} ox={cx} oy={cy} />
        </Fig>,
      );
      return;
    }
    if (isLine(it)) { freeLines.push(it); return; }
    if (isText(it)) {
      out.push(
        <At key={idx} x={it.x} y={it.y} i={Math.min(seq++, 6)} as={it.fs >= 60 ? "h2" : "p"}
            className={textClass(it)} style={textStyle(it, it.x, it.y)}>
          <Words tx={it} />
        </At>,
      );
      return;
    }
    const desk = DESK.test(it.n);
    const ground = GROUND.test(it.n);
    out.push(
      <Fig key={idx} x={it.x} y={it.y} fw={it.w} fh={it.h} i={ground ? 0 : Math.min(seq++, 6)} rise={!ground}
           desk={desk} className={`db-fig ${ground ? "db-ground" : ""}`}>
        <Shot p={it} x={0} y={0} seq={1} />
      </Fig>,
    );
  });

  return (
    <DbScope n={d.n}>
      <Board h={d.h} bg={`#${d.bg}`} label={`Designbag · ${d.label}`}>
        {out}
        {freeLines.length > 0 && (
          <div className="db-layer nb-desk"><Lines lines={freeLines} w={1920} h={d.h} /></div>
        )}
      </Board>
    </DbScope>
  );
}

/* ---------------------------------------------------------------
   THE WALKTHROUGH — the long film of the tool, with its own controls.
   Plays only when asked; a click on it never opens the slide viewer.
   --------------------------------------------------------------- */
export type WalkData = { eyebrow: string; heading: string; lead: string };
export const dWalk: WalkData = {
  eyebrow: "Walkthrough",
  heading: "The whole tool, start to finish.",
  lead: "Every screen of Designbag, from a new workspace to the sync into Figma, in one take.",
};
export function Walkthrough({ d }: { d: WalkData }) {
  const ref = useRef<HTMLVideoElement>(null);
  const near = useInView(ref, { once: true, margin: "100% 0px" });
  const onScreen = useInView(ref, { amount: 0.2 });
  useEffect(() => { const v = ref.current; if (v && !onScreen && !v.paused) v.pause(); }, [onScreen]);
  return (
    <DbScope n="walk">
      <Board h={1260} bg="#0a0b19" label="Designbag · Walkthrough">
        <At x={160} y={110} as="p" className="db-t db-m db-nw" style={{ "--fs": 16, color: "#adaee6", fontWeight: 500 } as Vars}>{d.eyebrow}</At>
        <At x={160} y={150} i={1} as="h2" className="db-t db-o db-xl db-nw"
            style={{ "--fs": 72, "--lh": 1.06, "--ls": "-0.025em", color: "#fff", fontWeight: 600 } as Vars}>{d.heading}</At>
        <At x={1180} y={166} i={2} as="p" className="db-t db-o"
            style={{ "--w": 580, "--fs": 20, "--lh": 1.55, color: "#ffffffa8" } as Vars}>{d.lead}</At>
        <Fig x={160} y={330} fw={1600} fh={770} i={3} className="db-walk">
          {/* stopPropagation: the controls belong to the film, not the viewer. */}
          <div className="db-walk__frame" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
            <video ref={ref} controls playsInline preload={near ? "metadata" : "none"}
                   poster="/uploads/designbag-walkthrough-poster.webp" aria-label="Designbag walkthrough">
              <source src="/uploads/designbag-walkthrough.mp4" type="video/mp4" />
            </video>
          </div>
        </Fig>
      </Board>
    </DbScope>
  );
}

/* One component per board, for the registry. */
export const Db = ({ d }: { d: DbBoardData }) => <DbBoard d={d} />;
export { DB };
