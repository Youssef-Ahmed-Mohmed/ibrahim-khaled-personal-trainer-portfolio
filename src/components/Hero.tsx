import Bi from "./Bi";
import { WA } from "@/lib/links";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="ph" role="img" aria-label="Coach Ibrahim Khaled in the gym"></div>
      <div className="wrap">
        <small><Bi ar="تدريب شخصي · متابعة يومية · نتائج حقيقية" en="Personal coaching with daily follow-up" /></small>
        <h1>
          <span className="ar">ابنِ جسمك.</span><span className="en">Build your body.</span>
          <span className="red ar">اكسر حدودك.</span><span className="red en">Break your limits.</span>
        </h1>
        <p><Bi ar="مع كوتش إبراهيم خالد هتاخد خطة تمرين وتغذية على مقاسك، ومتابعة كل يوم لحد ما توصل لهدفك." en="Training and nutrition plans built around you, with daily follow-up from Coach Ibrahim until you hit your goal." /></p>
        <div className="cta">
          <a className="btn r wa" href={WA} target="_blank" rel="noopener"><Bi ar="احجز تقييمك" en="Book your assessment" /></a>
          <a className="btn ghost" href="#results"><Bi ar="شوف النتائج" en="See the results" /></a>
        </div>
        <div className="hand">
          <svg viewBox="0 0 52 34" aria-hidden="true"><path d="M2 8c14 22 32 24 44 8M38 17l8-2-3-8" /></svg>
          <span><Bi ar="أنا معاك في كل خطوة. يلا نبدأ سوا." en="I’m with you every step. Let’s start together." /></span>
        </div>
      </div>
    </header>
  );
}
