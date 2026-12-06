"use client";
import { useEffect, useRef, useState } from "react";
import Bi from "./Bi";
import { transformations } from "@/data/site";
import { d } from "@/lib/rv";

const monthsAr = (n: number) => (n === 2 ? "شهرين" : n === 1 ? "شهر" : n + " شهور");

export default function Transformations() {
  const row = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const [lb, setLb] = useState<string | null>(null);
  useEffect(() => {
    const el = row.current!;
    const f = () => { const m = el.scrollWidth - el.clientWidth; setOn(Math.round((m > 0 ? Math.abs(el.scrollLeft) / m : 0) * (transformations.length - 1))); };
    el.addEventListener("scroll", f, { passive: true }); f();
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setLb(null); };
    document.addEventListener("keydown", k);
    return () => { el.removeEventListener("scroll", f); document.removeEventListener("keydown", k); };
  }, []);
  const go = (dir: number) => { const el = row.current!; const c = el.firstElementChild as HTMLElement; el.scrollBy({ left: dir * (c.offsetWidth + 20), behavior: "smooth" }); };
  return (
    <section id="results">
      <div className="wrap">
        <h2 className="rv"><Bi ar="نتائج بتتكلم" en="Results that speak" /></h2>
        <p className="lead rv" style={d(1, 0.1)}><Bi ar="ناس بدأت من الصفر وبقت بتشوف فرق حقيقي. اسحب وشوف." en="People who started from zero and now see a different person in the mirror. Swipe through." /></p>
      </div>
      <div className="tr-row" ref={row}>
        {transformations.map((t, i) => (
          <button type="button" className="tr-card rv z" style={d(i, 0.09)} key={t.img} onClick={() => setLb("/img/" + encodeURIComponent(t.img))}>
            <img src={"/img/" + encodeURIComponent(t.img)} alt={"IK Coaching transformation after " + t.months + " months"} loading="lazy" />
            <div><b><Bi ar={monthsAr(t.months)} en={t.months + " MONTHS"} /></b><span>IK COACHING</span></div>
          </button>
        ))}
      </div>
      <div className="arrows">
        <button className="lang" type="button" aria-label="السابق" onClick={() => go(-1)}>‹</button>
        <button className="lang" type="button" aria-label="التالي" onClick={() => go(1)}>›</button>
      </div>
      <div className="dots" aria-hidden="true">{transformations.map((t, i) => <i key={t.img} className={i === on ? "on" : ""} />)}</div>
      <div className={"lb" + (lb ? " on" : "")} role="dialog" aria-label="Transformation" onClick={() => setLb(null)}><img alt="" src={lb || undefined} /></div>
    </section>
  );
}
