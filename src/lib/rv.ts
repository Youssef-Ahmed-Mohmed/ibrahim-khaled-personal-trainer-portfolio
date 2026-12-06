import type { CSSProperties } from "react";
/** Reveal stagger helper: <div className="rv" style={d(i)} /> */
export const d = (i: number, base = 0.08) => ({ "--d": i * base + "s" } as CSSProperties);
