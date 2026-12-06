import { ReactNode } from "react";
/** Bilingual text: renders both spans, globals.css shows the one matching <html lang>. */
export default function Bi({ ar, en }: { ar: ReactNode; en: ReactNode }) {
  return (<><span className="ar">{ar}</span><span className="en">{en}</span></>);
}
