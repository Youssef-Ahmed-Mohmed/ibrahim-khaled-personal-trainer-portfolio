import Bi from "./Bi";
const words: [string, string][] = [["مفيش أعذار", "NO EXCUSES"], ["ابنِ إرثك", "BUILD YOUR LEGACY"], ["أفضل من إمبارح", "BETTER THAN YESTERDAY"], ["نتائج حقيقية", "REAL RESULTS"]];
export default function Marquee() {
  const row = (k: string) => words.map(([a, e], i) => <span key={k + i}><Bi ar={a} en={e} /></span>);
  return <div className="marq" aria-hidden="true"><div>{row("a")}{row("b")}{row("c")}{row("d")}</div></div>;
}
