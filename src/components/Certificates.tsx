"use client";
import { useEffect, useState } from "react";
import Bi from "./Bi";
import { certs } from "@/data/site";

/** Interactive certificate showcase with a featured frame and thumbnail rail. */
export default function Certificates() {
  const [selected, setSelected] = useState(0);
  const [lb, setLb] = useState<string | null>(null);
  const active = certs[selected];
  const image = (name: string) => encodeURI("/img/" + name);
  const move = (by: number) => setSelected((current) => (current + by + certs.length) % certs.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLb(null);
      if (lb) return;
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [lb]);

  return (
    <>
      <section id="certs" className="cert-section">
        <div className="wrap cert-heading">
          <div>
            <h2 className="rv"><Bi ar="الشهادات والاعتمادات" en="Credentials" /></h2>
            <p className="lead rv"><Bi ar="كل شهادة بتحكي خطوة في رحلتي المهنية. اختار شهادة لعرضها." en="Each certificate marks a step in my coaching journey. Select one to view it." /></p>
            <div className="cred rv"><span>NASM CPT</span><span>ACE</span><span>TASS</span><span>INSEP</span><span>PBLS</span></div>
          </div>
          <figure className="holder rv z">
            <img src="/img/cert-holder.jpg" alt="Coach Ibrahim holding his NASM certificate" />
            <figcaption><Bi ar="شهادة NASM الأصلية" en="My NASM certificate" /></figcaption>
          </figure>
        </div>

        <div className="wrap cert-exhibit">
          <div className="cert-featured">
            <div className="cert-paper-frame">
              <div className="cert-frame-label"><span>IK COACHING · CREDENTIALS</span><span>{String(selected + 1).padStart(2, "0")} / {String(certs.length).padStart(2, "0")}</span></div>
              <button type="button" className="cert-main-image" onClick={() => setLb(image(active.img))} aria-label="View certificate larger">
                <img src={image(active.img)} alt={active.alt} />
                <span className="cert-zoom-hint"><Bi ar="اضغط للتكبير" en="Click to enlarge" /></span>
              </button>
            </div>
            <div className="cert-details">
              <span className="cert-kicker"><Bi ar="اعتماد مهني" en="PROFESSIONAL CREDENTIAL" /></span>
              <h3>{active.title}</h3>
              <p><Bi ar={active.ar} en={active.en} /></p>
              <div className="cert-controls">
                <button type="button" onClick={() => move(-1)} aria-label="Previous certificate">←</button>
                <button type="button" onClick={() => move(1)} aria-label="Next certificate">→</button>
              </div>
            </div>
          </div>

          <div className="cert-rail" role="tablist" aria-label="Certificates">
            {certs.map((c, i) => (
              <button type="button" role="tab" aria-selected={selected === i} className={"cert-thumb" + (selected === i ? " active" : "")} key={c.img} onClick={() => setSelected(i)}>
                <span className="cert-thumb-image"><img src={image(c.img)} alt="" loading="lazy" /></span>
                <span className="cert-thumb-name">{c.title}</span>
                <span className="cert-thumb-num">{String(i + 1).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className={"lb" + (lb ? " on" : "")} role="dialog" aria-label="Certificate" aria-modal="true" onClick={() => setLb(null)}>
        <img alt={active.alt} src={lb || undefined} />
      </div>
    </>
  );
}
