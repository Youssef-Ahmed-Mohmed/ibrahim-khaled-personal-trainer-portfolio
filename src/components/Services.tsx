import Bi from "./Bi";
import Bleed from "./Bleed";
import { services } from "@/data/site";
import { d } from "@/lib/rv";

export default function Services() {
  return (
    <section id="services">
      <Bleed img="bg-services" />
      <div className="wrap">
        <h2 className="rv"><Bi ar="الخدمات اللي هتستفيد بيها" en="What you get" /></h2>
        <p className="lead rv" style={d(1, 0.1)}><Bi ar="من أول تقييم لحد ما تحقق هدفك، كل خطوة هتكون متظبطة على احتياجك." en="From the first assessment to the result, every step is set up for you." /></p>
        <div className="grid">
          {services.map((s, i) => (
            <div className="card rv" style={d(i, 0.07)} key={s.en[0]}><h3><Bi ar={s.ar[0]} en={s.en[0]} /></h3><p><Bi ar={s.ar[1]} en={s.en[1]} /></p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
