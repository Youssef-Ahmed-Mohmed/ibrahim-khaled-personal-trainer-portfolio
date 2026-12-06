import Bi from "./Bi";
import { gallery } from "@/data/site";

export default function Gallery() {
  return (
    <section id="gallery" style={{ paddingTop: 0 }}><div className="wrap">
      <h2><Bi ar="من داخل النادي الرياضي" en="Inside the gym" /></h2><p className="lead"></p>
      <div className="gal">{gallery.map((g) => <figure key={g.img}><img src={"/img/" + g.img + ".jpg"} alt={g.alt} loading="lazy" /></figure>)}</div>
    </div></section>
  );
}
