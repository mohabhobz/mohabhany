"use client";

import { forwardRef } from "react";

/* ---------------------------------------------------------------
   The one set of viewer controls for the whole site.

   Every case study opens images in a viewer (the board runs of Nawy,
   Hissatech and anything after them, and the older block lightbox).
   They all use these buttons, so the close button, the arrows and
   their look are identical everywhere. Styles: .viewer-btn in
   styles/globals.css, tokens --viewer-* in styles/tokens.css.
   --------------------------------------------------------------- */
type Kind = "close" | "prev" | "next";

const icons: Record<Kind, React.ReactNode> = {
  close: <path d="M18 6 6 18M6 6l12 12" />,
  prev: <path d="m15 18-6-6 6-6" />,
  next: <path d="m9 18 6-6-6-6" />,
};

export const ViewerButton = forwardRef<
  HTMLButtonElement,
  { kind: Kind; label: string; onClick: () => void; className?: string }
>(function ViewerButton({ kind, label, onClick, className }, ref) {
  return (
    <button ref={ref} type="button" aria-label={label}
            className={`viewer-btn viewer-btn--${kind}${className ? ` ${className}` : ""}`}
            onClick={(e) => { e.stopPropagation(); onClick(); }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
           strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {icons[kind]}
      </svg>
    </button>
  );
});
