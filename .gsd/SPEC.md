# SPEC.md — Project Specification

> **Status**: `FINALIZED`

## Vision
A "Zero-Prompt Resume Helper" that eliminates the "blank canvas" problem by providing a guided, zero-prompt AI experience. Users upload a resume and select a target role, and the system automatically analyzes the document to provide structured, actionable career feedback.

## Goals
1. Deliver instant, highly-personalized resume feedback without requiring the user to type an open-ended prompt.
2. Provide a structured output consisting of a fit score, missing skills, tailored improvements, and suggested bullet rewrites.
3. Ensure a seamless, intuitive UX that feels as natural as using a simple wizard or tapping through an app.

## Non-Goals (Out of Scope)
- No user accounts, authentication, or profiles
- No chat UI or free-form prompting
- No LinkedIn import or browser extension
- No live job scraping or ATS integrations
- No collaboration/sharing features
- No long-term document storage or history
- No mobile app
- No employer/recruiter dashboard

## Users
Non-technical job seekers who want professional, AI-powered resume improvements without the friction of learning prompt engineering or engaging with conversational bots.

## Constraints
- Technical: Must process resumes efficiently (PDF/text extraction) and output structured JSON from the AI.
- Architecture: Stateless design since there is no long-term storage or database for user history.
- Design: Must adhere to "no-prompt" design philosophy (sliders, dropdowns, uploads only).

## Success Criteria
- [ ] User can upload a resume (PDF/Text) successfully.
- [ ] User can select a target role from a predefined list or simple form.
- [ ] System reliably returns a Fit Score, Missing Skills, and Rewrite Suggestions.
- [ ] Zero traditional chat boxes are present in the core workflow.
