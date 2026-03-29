# Talos (RetractWatch-style Citation Integrity Scanner)

Talos analyzes bibliography citations to detect:
- direct retractions,
- cascade contamination (citations that depend on retracted work),
- safer replacement papers,
- an overall integrity score for the manuscript reference list.

## How We Used Each Tool

### Convex
- Used as the real-time backend and state store for long-running analysis jobs.
- `api/jobs` and `api/citations` tables store job status, per-citation updates, and final score.
- Frontend results page subscribes to live Convex data for progress and updates.
- Core usage exists in `web/app/api/check/route.ts`, `web/convex/*.ts`, and `web/app/results/[jobId]/ResultsConvexView.tsx`.

### OpenAI (LLM)
- Used to extract structured citations from uploaded PDF bibliography text.
- The extraction route calls an OpenAI-compatible chat endpoint and enforces JSON output:
  - input: bibliography text from PDF
  - output: `citations[]` with title/authors/year/doi
- Core usage exists in `web/app/api/extract/route.ts` and `lib/llmExtractConfig.ts`.

### Exa
- Used in the pipeline to suggest replacement papers for citations flagged as `retracted` or `cascade`.
- Integrated in Phase 4 of the analysis pipeline via `findReplacementPapers`.
- Core usage exists in `web/lib/pipeline.ts` and `web/lib/exa.ts`.

### Vercel / Next.js
- Frontend is built with Next.js App Router and API routes.
- Project is ready for Vercel-style deployment of the web app.
- Local environment uses `.env.local` for runtime configuration.

### Apify
- Not currently integrated in this codebase.
- If needed later, we can add it for web scraping/automation data enrichment before citation analysis.

### Mobin (or Mobbin)
- Not a runtime dependency in this repository.
- Can be credited as UI inspiration/research only (if used during design ideation).

### v0 (Vercel v0)
- No direct code-generated artifact from v0 is currently tracked here.
- If v0 was used for early UI mockups, mention it as prototyping support rather than backend/runtime infra.

## Pipeline Overview

1. PDF upload -> parse bibliography text
2. LLM extraction -> structured citations
3. DOI resolution (CrossRef)
4. Retraction check (Retraction Watch CSV)
5. Cascade detection (Semantic Scholar references)
6. Replacement suggestions (Exa)
7. Score + analytics persisted in Convex

## Local Development

From `web/`:

```bash
npm install
npm run convex
npm run dev
```

Then open `http://localhost:3000`.
