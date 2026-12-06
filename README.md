# Coach Ibrahim Khaled — Next.js (IK Coaching site)

نسخة Next.js مطابقة للموقع الأخير (نفس التصميم والسلوك)، جاهزة تكمل عليها.
A 1:1 port of the latest single-file site (`Coach_Ibrahim_Khaled (1).html`) — nothing redesigned.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure
```
public/img/            all 18 images (hero, gallery, about, 12 certificates)
src/app/               layout.tsx (fonts, RTL html), page.tsx (section order), globals.css (original CSS, unchanged)
src/app/api/           empty — put route handlers here (e.g. leads)
src/components/        Navbar, Hero, Strip, Services, Gallery, About, Certificates (3D ring + lightbox),
                       Packages, Contact (WhatsApp form), Footer, BackgroundCanvas (embers/pulse/lightning), Bi
src/context/           LangProvider: AR/EN + RTL/LTR toggle, saved in localStorage ("ika-lang")
src/data/site.ts       certificates, gallery, services, form options: edit content here
src/lib/links.ts       WhatsApp / Instagram / Facebook links
src/hooks, src/types   empty, for your next work
```

## Notes
- Bilingual text uses `<Bi ar="" en="" />`; `globals.css` shows the span matching `<html lang>`.
- WhatsApp link is still the QR link (`wa.me/qr/...`), so the form copies the message to the clipboard. With a plain `wa.me/20XXXXXXXXXX` number you can prefill the text directly (change `WA` in `src/lib/links.ts` and `Contact.tsx`).
- Packages section is still "coming soon", same as the source file.

## v2 changes
- Hero photo is screen-blended + radial-masked, so it melts into the animated canvas (no visible edges).
- Gallery removed: its 4 photos now live inside sections (`Bleed`: services, packages, contact; `about.jpg` in About).
- New `Transformations` (before/after posters, trimmed + normalised to 4:5 in `public/img/tr-*.jpg`), `Marquee`, `ScrollFX` (progress bar, parallax var, `.rv` reveal), intro curtain.
- New logo (`Logo.tsx`, gold-ring IK mark) and premium buttons (`.btn.r` red / `.btn.w` gold / `.btn.ghost`).
- Certificates section now has the photo of the coach holding his certificate (`cert-holder.jpg`).
- Reveal helper: add `className="rv"` (+ `z` zoom / `s` side) and `style={d(i)}` for stagger.
