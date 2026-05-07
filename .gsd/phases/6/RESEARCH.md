# Phase 6 Research: Intelligent Role Discovery & AI Experience Polish

## Role Discovery System
We will implement a searchable select component. 
Since we are staying single-page and "zero-prompt", we will pre-define a comprehensive list of roles grouped by category.
Categories:
- **Engineering**: Frontend, Backend, Full Stack, DevOps, Cloud, Mobile, Security.
- **Data & AI**: Data Scientist, Data Analyst, ML Engineer, AI Researcher.
- **Product & Design**: Product Manager, Product Designer, UX Researcher, UI Designer.
- **Business & Ops**: Business Analyst, Operations Manager, Project Manager, Sales Engineer.

## AI Perception: The Pulsing Orb
We will add a "Pulsing AI Orb" using CSS gradients and animations.
The orb will change color or pulse intensity based on the `loadingStage`.
Sequence:
1. Uploading Resume
2. Extracting Experience
3. Identifying Transferable Skills
4. Analyzing Career Alignment
5. Generating Resume Optimizations
6. Finalizing Recommendations

## Transitional Roles
We'll update the LLM prompt to identify "Transitional Roles". 
These are roles that are one step away from the current background, or intermediate steps towards the target role if the match is weak.

## Fit Label Mapping (Refined)
- 0-25: "Exploratory Match"
- 26-50: "Emerging Match"
- 51-75: "Moderate Match"
- 76-100: "Strong Match"
