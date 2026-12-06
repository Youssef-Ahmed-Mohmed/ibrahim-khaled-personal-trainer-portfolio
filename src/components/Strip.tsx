import Bi from "./Bi";
import { d } from "@/lib/rv";

export default function Strip() {
  return (
    <div className="strip"><div className="wrap">
      <div className="s rv" style={d(0)}><b>NASM <i>CPT</i></b><Bi ar="مدرب شخصي معتمد" en="Certified personal trainer" /></div>
      <div className="s rv" style={d(1)}><b>1<i>:</i>1</b><Bi ar="خطة على مقاسك" en="Plan built for you" /></div>
      <div className="s rv" style={d(2)}><b>24<i>/</i>7</b><Bi ar="متابعة ودعم" en="Follow-up and support" /></div>
      <div className="s rv" style={d(3)}><b>100<i>%</i></b><Bi ar="نتائج حقيقية" en="Real results" /></div>
    </div></div>
  );
}
