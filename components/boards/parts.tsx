import { asset, Img } from "./kit";

/** A Figma length: n Figma pixels in the current scope's unit. */
export const u = (n: number) => `calc(${n} * var(--u))`;

/**
 * An icon exactly as Figma exports it: a square frame, a group inset in
 * it, and the SVG inset again inside the group (negative, for the stroke).
 * Reproducing the two insets is what keeps a 1.5px stroke icon sitting
 * where the designer put it rather than stretched to the frame.
 */
export function Ico({ src, box, group, inner }: { src: string; box: number; group?: string; inner?: string }) {
  if (!group) {
    return <Img src={asset(src)} alt="" style={{ width: u(box), height: u(box), display: "block", flex: "none" }} />;
  }
  return (
    <span style={{ position: "relative", display: "block", width: u(box), height: u(box), flex: "none" }}>
      <span style={{ position: "absolute", inset: group }}>
        <span style={{ position: "absolute", inset: inner ?? 0 }}>
          <Img src={asset(src)} alt="" style={{ width: "100%", height: "100%", display: "block" }} />
        </span>
      </span>
    </span>
  );
}
