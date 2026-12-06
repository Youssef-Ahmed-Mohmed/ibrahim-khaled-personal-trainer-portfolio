import Bi from "./Bi";
import { WA } from "@/lib/links";

export default function About() {
  return (
    <section id="about" style={{ background: "rgba(10,10,10,.72)", backdropFilter: "blur(6px)" }}><div className="wrap about">
      <div className="im rv z"><img src="/img/gal-tee.jpg" alt="Coach Ibrahim Khaled in the gym" loading="lazy" /><span className="badge"><Bi ar="معتمد من NASM" en="NASM Certified" /></span></div>
      <div className="rv s">
        <h2 className="rv"><Bi ar="كوتش إبراهيم خالد" en="Coach Ibrahim Khaled" /></h2>
        <p><Bi ar="مدرب شخصي معتمد من الأكاديمية الوطنية للطب الرياضي (NASM). هدفي أساعدك توصل لهدفك بخطة واضحة وأسلوب بسيط من غير تعقيد." en="A personal trainer certified by the National Academy of Sports Medicine (NASM). My job is to get you to your goal with a clear plan and no complication." /></p>
        <div className="cred"><span>NASM CPT</span><span>NCCA</span><span>ACE S&amp;C</span><span className="ar">تدريب شخصي</span><span className="en">Personal training</span><span className="ar">تغذية</span><span className="en">Nutrition</span></div>
        <a className="btn r wa" href={WA} target="_blank" rel="noopener"><Bi ar="كلمني على واتساب" en="Message me on WhatsApp" /></a>
      </div>
    </div></section>
  );
}
