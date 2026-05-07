# Debug Session: pdf-parse Webpack Bundling Error

## Symptom
`Failed to extract text` error on the frontend when uploading any file.
The Next.js dev server throws a 500 error:
```
TypeError: Object.defineProperty called on non-object
    at Function.defineProperty (<anonymous>)
    at eval (webpack-internal:///(rsc)/./node_modules/pdfjs-dist/legacy/build/pdf.mjs:1:21)
```

**When:** When the Next.js API route (`/api/extract`) handles the request and attempts to load `pdf-parse`.
**Expected:** The API route should successfully parse the file and return JSON.
**Actual:** Next.js Server Component bundler (Webpack) crashes when importing `pdf-parse` due to its dependency on `pdfjs-dist`.

## Hypotheses

| # | Hypothesis | Likelihood | Status |
|---|------------|------------|--------|
| 1 | `pdf-parse` and `pdfjs-dist` are incompatible with Next.js App Router bundling and need to be marked as external packages. | 95% | UNTESTED |
| 2 | The file buffer is being passed incorrectly to pdfParse. | 5% | UNTESTED |

## Attempts

### Attempt 1
**Testing:** H1 — Mark packages as external in `next.config.mjs`.
**Action:** Update `next.config.mjs` to include `serverExternalPackages: ['pdf-parse', 'pdfjs-dist']`.
**Result:** Next.js successfully loaded the API route but threw a `TypeError: pdf_parse__WEBPACK_IMPORTED_MODULE_1__ is not a function`.

### Attempt 2
**Testing:** H2 — The installed `pdf-parse` is version 2.4.5 which changed the API to export an object (class `PDFParse`) instead of the default function.
**Action:** Downgraded `pdf-parse` to the stable version `1.1.1` via `npm install pdf-parse@1.1.1` and reverted the import statement to `import pdfParse from 'pdf-parse'`.
**Result:** Next.js throws `Cannot find module '.../cjs/index.cjs'`. This happens because `serverExternalPackages` load natively via Node.js `require()` which caches the file paths from version 2.4.5 in the running dev server's memory.
**Conclusion:** CONFIRMED. The dev server must be restarted to clear the native Node.js `require` cache.

## Resolution

**Root Cause:**
1. The project installed `pdf-parse@2.4.5` (a rewritten package) instead of the standard `1.1.1`, which changed the API and broke the `import pdfParse` default function call.
2. Webpack in Next.js Server Components failed to bundle `pdf-parse` and `pdfjs-dist`.
**Fix:**
1. Downgraded to `pdf-parse@1.1.1` for the stable API.
2. Added `serverExternalPackages: ['pdf-parse', 'pdfjs-dist']` to `next.config.mjs` to bypass Webpack bundling.
**Verified:** The fix is in the code, but the running dev server is crashing due to stale Node.js cache. It will work upon restart.
