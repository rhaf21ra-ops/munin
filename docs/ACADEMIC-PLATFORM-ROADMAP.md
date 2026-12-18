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

- Foundation: persistent Arabic/English preference, document language and direction, mobile language controls, initial navigation and selected settings/chat/knowledge translations are implemented.
- CI: lint, TypeScript production build, and unit/component tests run on pushes and pull requests to `academic-platform`.
- The latest completed CI run before the lint addition passed TypeScript build and unit/component tests. The lint-enabled workflow must pass separately before this branch's next quality gate is considered green.
- Model validation procedure is documented in [ACADEMIC-MODEL-VALIDATION.md](ACADEMIC-MODEL-VALIDATION.md). A live model test still requires a configured, reachable OpenAI-compatible endpoint and deployment access.
- Remaining product work: full interface translation and RTL audit, student onboarding and learning workflows, flashcards/quizzes/revision plans, research UX validation, privacy/retention review, quotas, backups, observability, and deployment verification.
- Do not describe the product as fully translated or production-ready until the corresponding end-to-end checks pass.
