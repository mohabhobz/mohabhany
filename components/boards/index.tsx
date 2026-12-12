"use client";

/* ============================================================
   BOARD REGISTRY
   A board block names a variant; this finds its component and its
   default copy, then lays the block's own `data` over the defaults.
   Anything not overridden keeps the Figma text.
   ============================================================ */

import type { ComponentType } from "react";
import * as J from "./nawy-journey";
import * as S from "./nawy-sahel";
import * as C from "./nawy-close";
import * as T from "./nawy-story";

type Entry = { label: string; C: ComponentType<{ d: never }>; d: unknown };
const e = <D,>(label: string, C: ComponentType<{ d: D }>, d: D): Entry =>
  ({ label, C: C as ComponentType<{ d: never }>, d });

export const BOARDS: Record<string, Entry> = {
  "nawy-problem":     e("Nawy · The problem", J.B02, J.d02),
  "nawy-arrive":      e("Nawy · How buyers arrive", J.B02c, J.d02c),
  "nawy-sofa":        e("Nawy · Scene: the sofa", J.B02b, J.d02b),
  "nawy-research":    e("Nawy · Research", T.BQuote, T.dResearch),
  "nawy-search":      e("Nawy · Step 1, search", J.B03, J.d03),
  "nawy-switch":      e("Nawy · The switch", J.B03b, J.d03b),
  "nawy-decision":    e("Nawy · The decision", T.BCompare, T.dDecision),
  "nawy-tablet":      e("Nawy · Tablet", J.B03c, J.d03c),
  "nawy-unit":        e("Nawy · Step 2, the unit", J.B04, J.d04),
  "nawy-gate":        e("Nawy · Scene: the gate", J.B04b, J.d04b),
  "nawy-price":       e("Nawy · Price", T.BCompare, T.dPrice),
  "nawy-filters":     e("Nawy · Filters", T.BPoints, T.dFilters),
  "nawy-call":        e("Nawy · Step 3, call", J.B05, J.d05),
  "nawy-app":         e("Nawy · Why an app", T.BPoints, T.dApp),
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
  "nawy-reflection":  e("Nawy · Reflection", T.BPoints, T.dReflection),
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
