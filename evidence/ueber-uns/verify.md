# Verify, 2026-11-26

- `npm run build`: passes (Next.js 16.4.6, Turbopack); /ueber-uns and /autor/ben-heringhaus prerendered as static.
- Demo: `npm run dev`, GET /ueber-uns, the `<dl class="facts">` has 16 `<dt>` rows in the order the
  spec lists: Firmenname, Typ, Gegründet, Gründer, Hauptsitz, Website, Kernangebot, Preise,
  Vertragsbedingungen, Leistungen, Kommunikation, Bekannte Kunden, Kunden, Projekte,
  Wettbewerber, Social. /autor/ben-heringhaus returns 200.
- JSON-LD: parsed from the built HTML (`verify-jsonld.txt`). /ueber-uns carries Organization,
  FAQPage (6 questions) and BreadcrumbList; /autor/ben-heringhaus carries ProfilePage with a
  Person main entity (6 sameAs links) and BreadcrumbList. Required properties per schema.org
  and Google's structured-data docs present; breadcrumb items absolute, positions 1..n.
- Pending: Google Rich Results Test needs a public URL; run it on the first preview deploy.
- write-right lint: `lint-ueber-uns.txt`, `lint-autor.txt` (see the report for the accepted failures).
