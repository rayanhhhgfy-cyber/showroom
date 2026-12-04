# Crew Colour — Rayyan Aljamal

A bright portfolio built live by twenty coloured cursors, like a shared design file with everyone in it.
Each cursor has its own colour and a name tag; they type a giant name, scan a cut-out portrait in front
of it, pin comment notes round him and count the numbers up. A colour highlight slides along the menu,
and every section below builds the same way as it scrolls in: the work with filters, an about with a
photo, colour tiles for services, a sideways process, quotes on a tile that changes colour, and a contact.
Hover anything afterwards and it is selected, Figma-style.

Built with Next.js 16 (App Router, TypeScript, plain CSS), GSAP and Lenis.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

Production is the Vercel project `showroom` (branch `main`), live at
https://rayyans-showroom.vercel.app. Every push to `main` deploys.

## Notes

- All pictures are local, in `public/` — the portrait cut-out, the about photo, and the project covers.
- No database is needed: `/api/health` returns `{"ok":true,"db":false}` when no `DATABASE_URL` is set.

---

هذا الموقع بُني بالكامل بواسطة ريان الجمل
