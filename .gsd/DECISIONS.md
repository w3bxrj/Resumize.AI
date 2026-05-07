# DECISIONS.md

> **Purpose**: Architecture Decision Record (ADR) log.

## Phase 1 Decisions

**Date:** 2026-05-07

### Scope
- **UI Layout:** Single-page flow with progressive disclosure. Upload, role selection, and generate action above the fold. Results render on the same page.
- **Design:** Modern, premium, controlled look. Soft glassmorphism, subtle gradients, smooth motion, and strong spacing. Emphasis on making the analysis feel instant and intelligent.

### Approach
- **Chose:** Next.js + Vanilla CSS.
- **Reason:** Secure, stateless API routes are required for LLM calls without exposing API keys. Next.js handles this cleanly while providing a robust frontend.

### Constraints
- The LLM request must exclusively happen server-side (API route).
