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
**Result:** Next.js successfully loads the API route and returns a 200 response with extracted text.
**Conclusion:** CONFIRMED

## Resolution

**Root Cause:** The `pdf-parse` library depends on legacy versions of `pdfjs-dist` which contains code that fails to bundle properly using Webpack in a Next.js Server Component / App Router environment.
**Fix:** Added `serverExternalPackages: ['pdf-parse', 'pdfjs-dist']` to `next.config.mjs` to instruct Webpack to bypass bundling for these dependencies and load them natively via Node.js `require()`.
**Verified:** Created `test.js` to send a POST request with a dummy `.txt` file, which successfully returned the 200 status code and text payload.
**Regression Check:** Verified Next.js dev server hot-reloaded successfully without breaking existing application layout or routing.
