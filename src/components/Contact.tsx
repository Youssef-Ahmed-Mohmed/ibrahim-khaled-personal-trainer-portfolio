"use client";
import { FormEvent, useState } from "react";
import Bi from "./Bi";
import Bleed from "./Bleed";
import { useLang } from "@/context/LangProvider";
import { WA, INSTAGRAM, FACEBOOK, waLink } from "@/lib/links";
import { questions } from "@/data/site";

const CONTACT_EMAIL = "hemaelmagc420@gmail.com";

export default function Contact() {
  const { lang: L } = useLang();
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState<number[]>([]);
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState(false);
  const [url, setUrl] = useState("");

  function pick(i: number) {
    const cur = step;
    setAns((a) => { const n = [...a]; n[cur] = i; return n; });
    setTimeout(() => setStep((s) => (s === cur ? cur + 1 : s)), 300);
  }
  function send(e: FormEvent) {
    e.preventDefault();
    if (phone.replace(/\D/g, "").length < 8) { setErr(true); return; }
    const g = questions[0].options[ans[0]], n = questions[1].options[ans[1]];
    const msg = L === "ar"
      ? "مرحبًا كابتن إبراهيم،\nهدفي: " + g.ar + "\nأحتاج: " + n.ar + "\nرقمي: " + phone
      : "Hi Coach Ibrahim,\nMy goal: " + g.en + "\nI need: " + n.en + "\nMy number: " + phone;
    const u = waLink(msg);
    setUrl(u); setStep(3);
    window.open(u, "_blank", "noopener");
  }
  function reset() { setStep(0); setAns([]); setPhone(""); setErr(false); }
  const q = questions[step];
  return (
    <>
      <section id="contact" className="contact"><div className="wrap contact-main">
        <div className="contact-intro">
          <h2 className="rv"><Bi ar="ابدأ رحلتك" en="Start now" /></h2>
          <p className="lead rv"><Bi ar="جاوب على سؤالين سريعين وسيتم تجهيز رسالة لك على واتساب." en="Answer a few quick questions and get a message ready on WhatsApp." /></p>
        </div>
        <div className="wiz rv z" role="group" aria-label="Start">
          <div className="wiz-bar"><i style={{ width: ((Math.min(step, 2) + 1) / 3) * 100 + "%" }} /></div>
          <div className="wiz-top">
            <span className="wiz-n">0{Math.min(step + 1, 3)}<small>/03</small></span>
            {step > 0 && step < 3 && <button type="button" className="wiz-back" aria-label="رجوع" onClick={() => setStep(step - 1)}>←</button>}
          </div>
          <div className="wiz-stage" key={step} aria-live="polite">
            <span className="wiz-slash" />
            {step < 2 && <>
              <h3 className="wiz-q"><span><Bi ar={q.ar} en={q.en} /></span></h3>
              <div className="wiz-opts">{q.options.map((o, i) => (
                <button type="button" key={i} className={"wiz-opt" + (ans[step] === i ? " on" : "")} style={{ animationDelay: 0.2 + i * 0.07 + "s" }} onClick={() => pick(i)}>
                  <em>{i + 1}</em><span><Bi ar={o.ar} en={o.en} /></span>
                </button>
              ))}</div>
            </>}
            {step === 2 && <form onSubmit={send}>
              <h3 className="wiz-q"><span><Bi ar="رقمك إيه؟" en="What’s your number?" /></span></h3>
              <input className={err ? "shake" : ""} type="tel" inputMode="tel" dir="ltr" autoFocus required autoComplete="tel" value={phone}
                onChange={(e) => { setPhone(e.target.value); setErr(false); }} placeholder="01X XXXX XXXX" />
              <p className="wiz-err" role="alert">{err ? (L === "ar" ? "اكتب رقم صحيح." : "Enter a valid number.") : ""}</p>
              <button className="btn r" type="submit" style={{ justifyContent: "center", width: "100%" }}><Bi ar="ابعت على واتساب" en="Send on WhatsApp" /></button>
            </form>}
            {step === 3 && <div className="wiz-done">
              <div className="wiz-ok"><svg viewBox="0 0 52 52" width="120" height="120"><circle cx="26" cy="26" r="23" /><path d="M15 27l8 8 15-17" /></svg></div>
              <h3 className="wiz-q"><span><Bi ar="تمام يا بطل!" en="You’re in!" /></span></h3>
              <p className="lead" style={{ margin: "0 auto 20px" }}><Bi ar="رسالتك جاهزة وهتفتح على واتساب. لو ما اتفتحتش، اضغط الزرار." en="Your message is ready and opening in WhatsApp. If it does not open, tap the button." /></p>
              <a className="btn w" href={url} target="_blank" rel="noopener"><Bi ar="افتح واتساب" en="Open WhatsApp" /></a>
              <button type="button" className="wiz-reset" onClick={reset}><Bi ar="ابدأ من جديد" en="Start over" /></button>
            </div>}
          </div>
        </div>
      </div></section>
      <section className="contact-social">
        <Bleed img="ik-logo.png" start />
        <div className="wrap contact-social-inner">
          <h2 className="rv"><Bi ar="تواصل معايا" en="Connect with me" /></h2>
          <div className="soc">
            <a href={"mailto:" + CONTACT_EMAIL}><Bi ar="البريد الإلكتروني" en="Email" /><span dir="ltr">{CONTACT_EMAIL}</span></a>
            <a href={INSTAGRAM} target="_blank" rel="noopener"><span>Instagram</span><span>@ibrahim_khaled16</span></a>
            <a href={FACEBOOK} target="_blank" rel="noopener"><span>Facebook</span><Bi ar="تابعني" en="Follow" /></a>
          </div>
        </div>
      </section>
    </>
  );
}
