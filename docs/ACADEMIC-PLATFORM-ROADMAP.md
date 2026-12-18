# Munin Academic Platform — Product Direction

This branch adapts upstream Munin into a bilingual learning and research platform. Preserve its chat, retrieval, deep-research, knowledge catalogue, artifact and authentication flows.

## Product goals
- Serve learners from school through university, plus independent researchers.
- Offer Arabic and English interfaces with correct RTL/LTR direction.
- Keep a useful free tier for students; add paid plans only after operating costs are measured.
- Make learning support and source-grounded research complementary. Do not present generated answers as verified facts.
- Work well on mobile browsers and installable PWA surfaces.

## Delivery sequence
1. Foundation: persistent language preference, RTL/LTR direction, mobile language control, identity and accessibility.
2. Student experience: onboarding for education stage and subject, learning-oriented home screen, study prompts and modes for explanation, practice and research.
3. Learning tools: step-by-step explanations, quizzes, flashcards, summaries and revision plans. Design APIs before implementing workflows.
4. Research tools: PDF understanding, citation-aware reports, source library and exportable artifacts.
5. Accounts and safety: age-appropriate defaults, privacy controls, abuse prevention, retention policy and clear AI limitations.
6. Operations: usage quotas, model/provider configuration, observability, backups and cost controls.
7. Commercial layer: optional paid plans after free-tier budget and fair-use limits are established.

## Engineering rules
- All work stays on academic-platform; do not push to main.
- Preserve upstream Apache-2.0 notices and attribution.
- Inference, storage, email and hosting have real costs; do not promise cost-free operation.
- Do not ship mock buttons as completed features.
- Validate typecheck, lint, unit tests and production build before release.
- Keep API contracts synchronized with backend changes.

## Current status
- Added academic-oriented page metadata.
- Added persistent Arabic/English preference, language switch controls and initial bilingual navigation labels.
- Added RTL document direction and typography fallback.
- Full interface translation, learning workflows, onboarding, quotas and production deployment remain future work.
