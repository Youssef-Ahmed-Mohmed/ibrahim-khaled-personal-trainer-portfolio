"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Lang = "ar" | "en";
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "ar", setLang: () => {} });
export const useLang = () => useContext(Ctx);

export default function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ar");
  useEffect(() => {
    try { const s = localStorage.getItem("ika-lang"); if (s === "en" || s === "ar") setLangState(s); } catch {}
  }, []);
  useEffect(() => {
    const h = document.documentElement;
    h.lang = lang; h.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = lang === "ar" ? "كوتش إبراهيم خالد | تدريب شخصي" : "Coach Ibrahim Khaled | Personal Coaching";
    try { localStorage.setItem("ika-lang", lang); } catch {}
  }, [lang]);
  return <Ctx.Provider value={{ lang, setLang: setLangState }}>{children}</Ctx.Provider>;
}
