"use client";
import Bi from "./Bi";
import Logo from "./Logo";
import { useLang } from "@/context/LangProvider";
import { WA } from "@/lib/links";

const links = [
  ["#about", "عن الكوتش", "About"], ["#services", "الخدمات", "Services"],
  ["#certs", "الشهادات", "Credentials"], ["#results", "النتائج", "Results"],
  ["#packages", "الباقات", "Packages"], ["#contact", "تواصل", "Contact"],
];
export default function Navbar() {
  const { lang, setLang } = useLang();
  return (
    <nav><div className="wrap">
      <Logo />
      <div className="links">{links.map(([h, a, e]) => <a key={h} href={h}><Bi ar={a} en={e} /></a>)}</div>
      <div className="nr">
        <button className="lang" id="lang" aria-label="Language" onClick={() => setLang(lang === "ar" ? "en" : "ar")}><Bi ar="English" en="العربية" /></button>
        <a className="btn r wa" href={WA} target="_blank" rel="noopener"><Bi ar="ابدأ دلوقتي" en="Start now" /></a>
      </div>
    </div></nav>
  );
}
