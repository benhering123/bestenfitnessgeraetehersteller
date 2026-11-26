# AEO audit, 2026-11-26

Tool: mcp__aeo-analyzer__aeo_audit on http://localhost:3047/fitnessgeraete-hersteller-vergleich (npm run dev). The tool reached localhost.

Overall 59/100. Content Quality 28/40 (direct answers 4, factual density 10, structured formatting 4, comprehensiveness 10). Authority 11/25 (author credentials 3, citations 5, E-E-A-T 3). Technical 16/20 (AI bot access 8, schema 3, performance 5). Freshness 4/15 (recency 2, updates 2).

Findings outside this slice's files:
- Freshness and schema: the page emits no Article/WebPage JSON-LD with datePublished/dateModified and no article:modified_time meta. That lives in app/[slug]/page.tsx (route metadata), which this slice may not edit.
- No robots.txt in the dev build; owned by another slice.
- Author credentials: the byline links /autor/ben-heringhaus; the credentials live on that page, not on the money page.

Recommendations the tool raised that the page already covers: definition sentence opens section 1; numbered list of five questions in section 7; Organization/About exist at /ueber-uns.
