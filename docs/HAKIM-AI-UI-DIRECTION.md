# Hakim AI — desktop UI direction

## Product identity
- Public product name: **حكيم AI (Hakim AI)**.
- Keep Munin as the underlying open-source project/technical foundation in repository documentation only; do not show "Munin" to end users unless an About/credits page requires it.
- The product must open as a normal hosted website on laptop and desktop browsers, as well as remain usable on tablets and phones.

## Reference screenshots supplied by the user
Use the two supplied Doctor Heart AI screenshots as visual/layout inspiration, not as a request to reproduce a medical clinic product:
- A clean Arabic RTL login page with a dark navy top navigation bar, prominent product identity, and a two-column hero/login composition.
- A dashboard with a light background, rounded white cards, clear top navigation, compact statistics, quick actions, and a large content area.
- Use a polished, modern, accessible design. Avoid copying the Doctor Heart AI name, heart logo, medical illustration, or medical dashboard content.

## Hakim AI adaptation
- Replace medical content with academic and scientific research content.
- Login screen: Hakim AI logo/wordmark, Arabic/English language support, secure sign-in, concise value proposition: "مساعدك الذكي للبحث والتعلّم".
- Main dashboard: greeting, recent conversations, research projects, paper search, uploaded documents, Deep Research jobs, and quick actions.
- Main navigation: الرئيسية، المحادثة، البحث العلمي، أبحاثي، ملفاتي، المشاريع، التقارير، الإعدادات.
- Dashboard metrics should be real data only (e.g. saved papers, active projects, completed reports); do not show fabricated counts.
- Maintain clear RTL Arabic layout and correct LTR English layout.
- Desktop: use available width intelligently with a persistent navigation/header and multi-column dashboard cards. Laptop viewport must not require mobile emulation.
- Mobile/tablet: responsive single-column or compact layout, with no horizontal overflow.
- Keep accessibility: keyboard navigation, visible focus, sufficient contrast, semantic labels, and readable font sizes.

## Technical requirements
- Preserve the existing research capabilities and routes; visual redesign must not remove working functionality.
- Use Bolt Cloud authentication and server-side functions for privileged operations.
- Never expose Gemini API keys or backend service secrets in browser code.
- Keep the app responsive and ensure the same hosted URL opens on laptop and phone. Localhost URLs are only for local development and are not accessible from another device.
- Do not claim the desktop deployment is live until Bolt hosting is published and tested from a separate laptop/browser.

## Bolt implementation instruction
Implement the visual identity and responsive layouts described here in Phase 1. Rename visible UI branding to Hakim AI while preserving existing functionality and routes. Treat the screenshots as layout inspiration only; do not build a medical system. First inspect the existing app components and routing, then make incremental changes and report exact files changed and tests run.
