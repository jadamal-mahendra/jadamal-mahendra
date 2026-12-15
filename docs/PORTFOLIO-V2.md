# Portfolio v2 — implementation baseline

Approved scope: 10 MVP epics, 4 Phase 2 epics, 1 Phase 3 epic. This branch implements an initial MVP foundation, not the full approved release.

Implemented in source: Next.js routes, editorial responsive design, public-profile dataset, selected work, experience and contact pages, article archive, canonical metadata and gated indexing, bounded AI request/response interfaces, rate-limit and consent requirements, optional analytics instrumentation, basic guard tests and CI configuration.

Release blockers:
- Review full career history, current titles, credentials and original case studies; no new experience-year claim or confidential client data is published.
- Replace archived April 2025 PDF after owner review.
- Review tracked environment file and historical exposure securely; rotate exposed credentials where appropriate. The file is removed from this branch only, not from Git history or main.
- Generate and commit dependency lockfile after successful installation. Review current framework and transitive security advisories; no production rollout until patched and scanned.
- AI is intentionally disabled unless explicit server configuration and durable quota storage exist. Validate provider model, response quality, prompt injection, rate limits and privacy. Streaming, conversational follow-ups, evidence entailment checks and full evaluation suite remain pending.
- Verify every legacy article URL, editorial quality, tags, image links, redirects and Search Console data. No article deletion approved. Daily publishing workflow is disabled on this branch only.
- Complete contact workflow, privacy review, event tracking, keyboard/mobile/visual checks, performance, end-to-end tests and protected Vercel preview before merge.
- Enable indexing only on verified production domain after owner approval. No automatic production deployment requested.
- Phase 2 and Phase 3 are intentionally not implemented in this baseline.

Run: npm install; npm test; npm run build; npm run typecheck; npm audit --audit-level=high.

## Validation update
Initial CI passed install, tests, build, TypeScript and generated all 139 blog routes. Dependency audit identified GHSA-68fv-2mgg-jv7q; pin source-map-js to patched 1.2.2 and re-run the full gate. Initial Vercel preview reached READY; visual and runtime validation remains pending.

## Runtime regression gate
`npm run smoke` starts the built site on localhost, validates static route HTTP responses and canonical metadata, all legacy blog article and tag URLs, the archived PDF response signature, unknown routes, security headers, robots and the disabled AI endpoint. No AI provider request or email is sent. A passing smoke run does not certify visual quality, accessibility or enabled AI functionality.

## Audience conversion and professional evidence expansion
Approved follow-up: recruiter hub, expertise matrix, project collaboration page, previously published scope highlights, recognition, richer case studies and a client-side project inquiry draft. No backend contact storage or email sending; no confirmed availability, prices or delivery commitments. Public source: previous portfolio content and owner-described sanitized project summaries. GraphRAG and transportation case overviews require owner evidence/disclosure review before release and are not included in AI evidence until verified. Original case study URLs retained. New PDF, full chronology, certifications, testimonials, real screenshots, verified impact metrics, scheduling integration, AI configuration and Phase 2 demos remain pending. Consulting engagements require applicable employment/contract clearance. The existing archived PDF remains labeled.

## Professional evidence review
Employment designation reconciled to Lead Software Engineer, separate from the AI/technical leadership positioning. Updated HTML resume and explicitly labeled one-page December 2026 review PDF. Previous PDF preserved. Contribution summaries expanded based on prior public portfolio and sanitized owner-provided professional information. Do not publish internal ticket counts, proprietary screenshots or unapproved credentials. Earlier career dates, education, certifications, independently verified outcomes, role-specific reference evidence and genuine approved visuals remain release gates. No claims of independent credential validation.

## Owner-directed résumé revision
Original April 2025 two-page FlowCV PDF retained. The new download uses the original PDF structure, font and two rows of rounded badges; only the SKILLS content stream region has been replaced. No personal projects, dates, employment titles, educational details or award content added. Old archive is retained. Supersedes the one-page review draft. The HTML portfolio remains a separate expanded professional overview. The original titles and experience wording in the PDF are deliberately unchanged per owner request.