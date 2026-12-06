"use client";
import { useEffect, useRef } from "react";

/** Fixed canvas background: heartbeat glow + shockwave, rising embers (dodge the cursor), random lightning. */
export default function BackgroundCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const x = cv.getContext("2d");
    if (!x) return;
    let W = 0, H = 0, D = 1, P: any[] = [], mx = -999, my = -999, bolt: any = null, nextB = 2.5, last = 0, raf = 0;
    const still = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    const R = (a: number, b: number) => a + Math.random() * (b - a);
    const mk = (i: boolean) => ({ x: R(0, W), y: i ? R(0, H) : H + 10, v: R(18, 70), s: R(0.8, 2.6), ph: R(0, 6.28), sw: R(8, 30), f: R(1, 3) });
    function jag(x1: number, y1: number, x2: number, y2: number, d: number, o: number[][], br: boolean) {
      const l = Math.hypot(x2 - x1, y2 - y1);
      if (d <= 0 || l < 14) { o.push([x1, y1, x2, y2]); return; }
      const mxp = (x1 + x2) / 2 + R(-1, 1) * l * 0.25, myp = (y1 + y2) / 2;
      jag(x1, y1, mxp, myp, d - 1, o, br); jag(mxp, myp, x2, y2, d - 1, o, br);
      if (!br && d > 3 && Math.random() < 0.3) jag(mxp, myp, mxp + R(-160, 160), myp + R(70, 170), 3, o, true);
    }
    function mkBolt(t: number) { const s = R(0.1, 0.9) * W, o: number[][] = []; jag(s, -10, s + R(-120, 120), H * R(0.45, 0.8), 6, o, false); return { o, t0: t }; }
    function frame(t: number, dt: number) {
      x!.globalCompositeOperation = "source-over"; x!.fillStyle = "#070707"; x!.fillRect(0, 0, W, H);
      const ph = (t % 1.6) / 1.6, beat = Math.exp(-Math.pow((ph - 0.08) * 18, 2)) + 0.6 * Math.exp(-Math.pow((ph - 0.26) * 18, 2)), cx = W / 2, cy = H * 1.05, mr = Math.max(W, H);
      const g = x!.createRadialGradient(cx, cy, 0, cx, cy, mr * 0.95);
      g.addColorStop(0, "rgba(229,32,42," + (0.16 + 0.3 * beat) + ")"); g.addColorStop(0.5, "rgba(120,8,14," + (0.08 + 0.12 * beat) + ")"); g.addColorStop(1, "rgba(7,7,7,0)");
      x!.fillStyle = g; x!.fillRect(0, 0, W, H);
      x!.strokeStyle = "rgba(255,50,40," + ((1 - ph) * 0.22) + ")"; x!.lineWidth = 2 + (1 - ph) * 10; x!.beginPath(); x!.arc(cx, cy, ph * mr * 1.1, 0, 6.283); x!.stroke();
      x!.globalCompositeOperation = "lighter";
      for (let i = 0; i < P.length; i++) {
        let p = P[i]; p.y -= p.v * dt * (1 + beat * 1.2); p.x += Math.sin(t * p.f + p.ph) * p.sw * dt;
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < 22000) { const k = (1 - d2 / 22000) * 160 * dt / Math.sqrt(d2 || 1); p.x += dx * k; p.y += dy * k; }
        if (p.y < -10) P[i] = p = mk(false);
        const al = (0.35 + 0.65 * Math.abs(Math.sin(t * p.f * 2 + p.ph))) * (p.y / H * 0.6 + 0.4);
        x!.fillStyle = "rgba(255," + ((90 + p.s * 25) | 0) + ",30," + al * 0.18 + ")"; x!.beginPath(); x!.arc(p.x, p.y, p.s * 4, 0, 6.283); x!.fill();
        x!.fillStyle = "rgba(255,200,120," + al + ")"; x!.beginPath(); x!.arc(p.x, p.y, p.s * 0.9, 0, 6.283); x!.fill();
      }
      if (!still) {
        if (t > nextB) { bolt = mkBolt(t); nextB = t + R(3.5, 8); }
        if (bolt) {
          const age = t - bolt.t0; let a = Math.max(0, 1 - age / 0.5);
          if (a <= 0) bolt = null;
          else {
            if (age < 0.12) { x!.fillStyle = "rgba(255,60,50," + 0.1 * (1 - age / 0.12) + ")"; x!.fillRect(0, 0, W, H); }
            a *= (age % 0.16 < 0.08) ? 1 : 0.55;
            for (let j = 0; j < 2; j++) {
              x!.beginPath(); for (const s of bolt.o) { x!.moveTo(s[0], s[1]); x!.lineTo(s[2], s[3]); }
              x!.lineWidth = j ? 1.6 : 7; x!.strokeStyle = j ? "rgba(255,225,215," + 0.9 * a + ")" : "rgba(255,40,30," + 0.25 * a + ")"; x!.stroke();
            }
          }
        }
      }
      x!.globalCompositeOperation = "source-over";
    }
    function rs() {
      D = Math.min(window.devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D; x!.setTransform(D, 0, 0, D, 0, 0);
      const n = Math.min(150, Math.floor(W * H / 9000)); P = []; for (let i = 0; i < n; i++) P.push(mk(true));
      if (still) frame(1.2, 0.016);
    }
    const onMove = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; };
    const onLeave = () => { mx = my = -999; };
    addEventListener("resize", rs); addEventListener("pointermove", onMove); addEventListener("pointerleave", onLeave);
    rs();
    if (!still) { const f = (ts: number) => { const t = ts / 1000, dt = Math.min(0.05, Math.max(0, t - last)); last = t; if (!document.hidden) frame(t, dt); raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); }
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", rs); removeEventListener("pointermove", onMove); removeEventListener("pointerleave", onLeave); };
  }, []);
  return <canvas id="bg" ref={ref} aria-hidden="true" />;
}
