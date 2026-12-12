"use client";

/* ============================================================
   BOARD REGISTRY
   A board block names a variant; this finds its component and its
   default copy, then lays the block's own `data` over the defaults.
   Anything not overridden keeps the Figma text.
   ============================================================ */

import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import * as J from "./nawy-journey";
import * as S from "./nawy-sahel";
import * as C from "./nawy-close";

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
   board opens it on its own, like a Behance project image: a dark
   stage, the slide as wide as the window allows, a close button,
   Esc or a click on the stage to leave.
   --------------------------------------------------------------- */
type BoardBlock = { id: string; variant: string; data?: Record<string, unknown> };

export function BoardRun({ blocks }: { blocks: BoardBlock[] }) {
  const [open, setOpen] = useState<BoardBlock | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastRef = useRef<HTMLElement | null>(null);
  const close = useCallback(() => { setOpen(null); lastRef.current?.focus(); }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, close]);

  return (
    <>
      {blocks.map((b) => (
        <div key={b.id} className="nb-zoomable" role="button" tabIndex={0}
             aria-label="Open this slide larger"
             onClick={(e) => { lastRef.current = e.currentTarget; setOpen(b); }}
             onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lastRef.current = e.currentTarget; setOpen(b); } }}>
          <BoardView variant={b.variant} data={b.data} />
        </div>
      ))}

      {/* On <body>, so nothing on the page (the sheet's stacking, the
          language button) can sit over it. .nb carries the tokens. */}
      {open && createPortal(
        <div role="dialog" aria-modal="true" aria-label="Slide preview" className="nb nb-zoom"
             onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
          <div className="nb-zoom__slide"><BoardView variant={open.variant} data={open.data} /></div>
          <button ref={closeRef} onClick={close} aria-label="Close preview" className="lb__close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>,
        document.body,
      )}
    </>
  );
}
