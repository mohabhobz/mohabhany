"use client";

/* ============================================================
   BOARD REGISTRY
   A board block names a variant; this finds its component and its
   default copy, then lays the block's own `data` over the defaults.
   Anything not overridden keeps the Figma text.
   ============================================================ */

import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { useSiteReady } from "@/components/ui/Loading";
import { LazyContext } from "./kit";
import * as J from "./nawy-journey";
import * as S from "./nawy-sahel";
import * as C from "./nawy-close";
import * as H from "./hissatech";
import * as ML from "./metlife";
import * as DBG from "./designbag";
import { ViewerButton } from "@/components/ui/ViewerButton";

type Entry = { label: string; C: ComponentType<{ d: never }>; d: unknown };
const e = <D,>(label: string, C: ComponentType<{ d: D }>, d: D): Entry =>
  ({ label, C: C as ComponentType<{ d: never }>, d });

export const BOARDS: Record<string, Entry> = {
  "nawy-cover":       e("Nawy · Cover", J.B01, J.d01),
  "nawy-problem":     e("Nawy · The problem", J.B02, J.d02),
  "nawy-arrive":      e("Nawy · How buyers arrive", J.B02c, J.d02c),
  "nawy-sofa":        e("Nawy · Scene: the sofa", J.B02b, J.d02b),
  "nawy-search":      e("Nawy · Step 1, search", J.B03, J.d03),
  "nawy-switch":      e("Nawy · The switch", J.B03b, J.d03b),
  "nawy-tablet":      e("Nawy · Tablet", J.B03c, J.d03c),
  "nawy-unit":        e("Nawy · Step 2, the unit", J.B04, J.d04),
  "nawy-gate":        e("Nawy · Scene: the gate", J.B04b, J.d04b),
  "nawy-call":        e("Nawy · Step 3, call", J.B05, J.d05),
  "nawy-coast":       e("Nawy · Sahel, the coast", S.B05b, S.d05b),
  "nawy-trust":       e("Nawy · Sahel, trust", S.B05c, S.d05c),
  "nawy-owner":       e("Nawy · Scene: owner on the coast", S.B05c2, S.d05c2),
  "nawy-map":         e("Nawy · Sahel, the map", S.B05d, S.d05d),
  "nawy-masterplan":  e("Nawy · Masterplans", S.B05e, S.d05e),
  "nawy-distance":    e("Nawy · Distance", S.B05f, S.d05f),
  "nawy-sahel-outcome": e("Nawy · Sahel outcome", S.B05g, S.d05g),
  "nawy-flow":        e("Nawy · User flow", C.B06, C.d06),
  "nawy-type":        e("Nawy · Type and colour", C.B07, C.d07),
  "nawy-stores":      e("Nawy · App stores", C.B07b, C.d07b),
  "nawy-posters":     e("Nawy · Brand posters", C.B07c, C.d07c),
  "nawy-outcome":     e("Nawy · Outcome", C.B08, C.d08),
  "nawy-thanks":      e("Nawy · Thank you", C.B09, C.d09),
  "hissatech-cover":    e("Hissatech · Cover", H.B01, H.d01),
  "hissatech-problem":  e("Hissatech · The problem", H.B02, H.d02),
  "hissatech-arrive":   e("Hissatech · How visitors arrive", H.B03, H.d03),
  "hissatech-before":   e("Hissatech · Before and after", H.B04, H.d04),
  "hissatech-sum":      e("Hissatech · The arithmetic", H.B05, H.d05),
  "hissatech-share":    e("Hissatech · How a share is made", H.B06, H.d06),
  "hissatech-calc":     e("Hissatech · The calculator", H.B07, H.d07),
  "hissatech-trust":    e("Hissatech · Trust you can check", H.B08, H.d08),
  "hissatech-arabic":   e("Hissatech · Arabic first", H.B09, H.d09),
  "hissatech-flow":     e("Hissatech · User flow", H.B10, H.d10),
  "hissatech-visual":   e("Hissatech · Visual language", H.B11, H.d11),
  "hissatech-outcome":  e("Hissatech · Outcome", H.B12, H.d12),
  "hissatech-thanks":   e("Hissatech · Thank you", H.B13, H.d13),
  "metlife-cover":      e("MetLife · Cover", ML.B01, ML.d01),
  "metlife-brand":      e("MetLife · Brand moments", ML.B01b, ML.d01b),
  "metlife-case":       e("MetLife · The case in 30 seconds", ML.B01c, ML.d01c),
  "metlife-moment":     e("MetLife · The moment", ML.B02, ML.d02),
  "metlife-numbers":    e("MetLife · The problem in numbers", ML.B03, ML.d03),
  "metlife-audit":      e("MetLife · Audit", ML.B04, ML.d04),
  "metlife-research":   e("MetLife · Research", ML.B05, ML.d05),
  "metlife-persona":    e("MetLife · Persona", ML.B06, ML.d06),
  "metlife-structure":  e("MetLife · Structure", ML.B07, ML.d07),
  "metlife-wireframes": e("MetLife · Wireframes", ML.B07b, ML.d07b),
  "metlife-home":       e("MetLife · Home", ML.B08, ML.d08),
  "metlife-findcare":   e("MetLife · Find care", ML.B09, ML.d09),
  "metlife-approvals":  e("MetLife · Approvals", ML.B10, ML.d10),
  "metlife-card":       e("MetLife · Member card", ML.B11, ML.d11),
  "metlife-visit":      e("MetLife · The visit", ML.B11b, ML.d11b),
  "metlife-arabic":     e("MetLife · Arabic", ML.B12, ML.d12),
  "metlife-visual":     e("MetLife · Visual language", ML.B13, ML.d13),
  "metlife-validation": e("MetLife · Validation", ML.B14, ML.d14),
  "metlife-thanks":     e("MetLife · Thank you", ML.B15, ML.d15),
  ...Object.fromEntries(Object.values(DBG.DB).map((b) => [`designbag-${b.slug}`, e(`Designbag · ${b.label}`, DBG.Db, b)])),
  "designbag-walkthrough": e("Designbag · Walkthrough", DBG.Walkthrough, DBG.dWalk),
};

/** Objects merge key by key. Arrays merge item by item, so a translation
    can give only the strings of each card; items past the defaults are
    added. Strings and numbers replace, an empty string keeps the default. */
function merge(base: unknown, over: unknown): unknown {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base) && Array.isArray(over)) return base.map((x, i) => merge(x, over[i])).concat(over.slice(base.length));
  if (typeof over === "string" && over.trim() === "") return base;
  if (typeof base === "object" && base && !Array.isArray(base) && typeof over === "object" && !Array.isArray(over)) {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(over as Record<string, unknown>)) out[k] = merge(out[k], v);
    return out;
  }
  return over;
}

export function BoardView({ variant, data }: { variant: string; data?: Record<string, unknown> }) {
  const entry = BOARDS[variant];
  if (!entry) return null;
  const { C } = entry;
  return <C d={merge(entry.d, data) as never} />;
}

/* ---------------------------------------------------------------
   THE RUN — every board of a study, one under the other. Clicking a
   board opens the slide viewer, which works like Behance's:
   - FIT: the slide as large as the window allows, whole, on a dark stage.
   - FULL: click the slide to open it at the window's full width and
     scroll through it; click again to go back to FIT.
   - Previous and next buttons, the arrow keys, or a swipe on a phone
     turn through the slides. The close button or Esc leaves.
   --------------------------------------------------------------- */
type BoardBlock = { id: string; variant: string; data?: Record<string, unknown> };


export function BoardRun({ blocks }: { blocks: BoardBlock[] }) {
  const [at, setAt] = useState<number | null>(null);
  const [full, setFull] = useState(false);
  const ratios = useRef<number[]>([]);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const last = blocks.length - 1;
  /* The first half of the boards loads with the page and holds the loading
     screen; the rest is lazy. Once the visitor is in, every lazy image is
     let go, so the lower boards fetch while the top is being read. */
  const eager = Math.ceil(blocks.length / 2);
  const ready = useSiteReady();
  const runRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => {
      runRef.current?.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((im) => { im.loading = "eager"; });
    }, 600);
    return () => clearTimeout(t);
  }, [ready]);

  const openAt = (i: number) => {
    /* Each slide's own height-to-width ratio, read from the page, so the
       viewer can size any slide before it renders. */
    ratios.current = items.current.map((el) => (el ? el.offsetHeight / el.offsetWidth : 0.5625));
    setFull(false);
    setAt(i);
  };
  const close = useCallback(() => {
    setAt((i) => { if (i != null) items.current[i]?.focus(); return null; });
    setFull(false);
  }, []);
  const go = useCallback((step: number) => {
    setAt((i) => (i == null ? i : Math.min(last, Math.max(0, i + step))));
    setFull(false);
  }, [last]);

  useEffect(() => {
    if (at == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      /* Left and right follow the screen, whatever the reading direction. */
      if (e.key === "ArrowRight") go(document.documentElement.dir === "rtl" ? -1 : 1);
      if (e.key === "ArrowLeft") go(document.documentElement.dir === "rtl" ? 1 : -1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [at, close, go]);

  useEffect(() => { if (at != null) closeRef.current?.focus(); }, [at == null]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { stageRef.current?.scrollTo({ top: 0 }); }, [at, full]);

  /* On a phone the viewer has one step (see the viewer CSS): no second
     zoom and no swiping between slides. */
  const phone = () => window.matchMedia("(max-width: 767px)").matches;
  const b = at == null ? null : blocks[at];
  return (
    <>
      <div ref={runRef} className="nb-run__boards">
      {blocks.map((blk, i) => (
        <LazyContext.Provider key={blk.id} value={i >= eager}>
        <div ref={(el) => { items.current[i] = el; }} className="nb-zoomable" role="button" tabIndex={0}
             aria-label="Open this slide in the viewer"
             onClick={() => openAt(i)}
             onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(i); } }}>
          <BoardView variant={blk.variant} data={blk.data} />
        </div>
        </LazyContext.Provider>
      ))}
      </div>

      {/* On <body>, so nothing on the page (the sheet's stacking, the
          language button) can sit over it. .nb carries the tokens. */}
      {b && at != null && createPortal(
        <div role="dialog" aria-modal="true" aria-label={`Slide ${at + 1} of ${blocks.length}`}
             className="nb nb-viewer" data-full={full || undefined}
             style={{ "--ratio": ratios.current[at] ?? 0.5625 } as React.CSSProperties}>
          <div ref={stageRef} className="nb-viewer__stage"
               onClick={(e) => { if (e.target === e.currentTarget) close(); }}
               onTouchStart={(e) => { const t = e.touches[0]; touch.current = { x: t.clientX, y: t.clientY }; }}
               onTouchEnd={(e) => {
                 const s = touch.current; touch.current = null;
                 if (!s || full || phone()) return;
                 const t = e.changedTouches[0]; const dx = t.clientX - s.x; const dy = t.clientY - s.y;
                 if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
               }}>
            <div key={b.id} className="nb-viewer__slide" onClick={() => { if (!phone()) setFull((f) => !f); }}>
              <BoardView variant={b.variant} data={b.data} />
            </div>
          </div>
          {!full && at > 0 && (
            <ViewerButton kind="prev" label="Previous slide" onClick={() => go(-1)} className="nb-viewer__nav" />
          )}
          {!full && at < last && (
            <ViewerButton kind="next" label="Next slide" onClick={() => go(1)} className="nb-viewer__nav" />
          )}
          <ViewerButton ref={closeRef} kind="close" label="Close viewer" onClick={close} />
        </div>,
        document.body,
      )}
    </>
  );
}
