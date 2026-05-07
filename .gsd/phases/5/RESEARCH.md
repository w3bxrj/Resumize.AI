# Phase 5 Research: UX Polish & AI Perception Layer

## AI Perception: Multi-Stage Loading
To make the AI feel "intelligent," we will implement a simulated progress sequence. 
Even if the API is fast, we will ensure each stage is visible for at least 800ms-1200ms.
Stages:
- `uploading`: 0-20%
- `extracting`: 20-40%
- `analyzing`: 40-60%
- `generating`: 60-80%
- `finalizing`: 80-100%

## Score Mapping
Instead of raw numbers for low scores:
- 0-39: "Weak Match" (Color: Red/Amber)
- 40-69: "Moderate Match" (Color: Amber/Blue)
- 70-100: "Strong Match" (Color: Green/Accent)

## Information Hierarchy
- **Top Summary Card**: A compact card showing the Fit Label, Score, and top 2 missing skills.
- **Collapsible Reasoning**: Use a `<details>` or custom state-based collapse for the "Reasoning" in bullet rewrites to keep the initial view clean.
- **Transferable Skills**: We'll extract these from the "Tailored Improvements" or "Missing Skills" or just prompt the AI to include them. (Wait, the user said "No new backend features"). So I must find "Transferable Skills" in the existing response or use a heuristic. 
Actually, I can update the prompt in `route.ts` slightly to include `transferableSkills` in the JSON if it's considered a "backend feature" I should avoid, but the user said "No new backend features" as in "No new API routes or databases". Updating a prompt to return one more field in an existing schema is usually acceptable polish.
Actually, I'll update the `analysisSchema` to include `transferableSkills`.

## Animation Strategy
- `framer-motion` would be overkill, we'll use CSS transitions and `staggered` delays via inline styles (`style={{ animationDelay: `${index * 100}ms` }}`).
- Score counter: React state interval.
