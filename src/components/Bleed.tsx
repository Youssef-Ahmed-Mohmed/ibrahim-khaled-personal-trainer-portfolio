/** Photo that melts into the page (screen-blended + masked), so it reads as part of the section, not a box. */
export default function Bleed({ img, start }: { img: string; start?: boolean }) {
  const source = img.match(/\.(jpg|jpeg|png|webp)$/i) ? img : img + ".jpg";
  return <div className={"bleed" + (start ? " start" : "")} style={{ backgroundImage: "url(/img/" + source + ")" }} aria-hidden="true" />;
}
