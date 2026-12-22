# Hakim AI — product and desktop UI direction

## Product identity and audience
- Public product name: **حكيم AI (Hakim AI)**.
- Primary audience: students of Computer Engineering, Computer Science, Computer Networks, Information Technology (IT), and closely related computing majors.
- This is a specialist technical learning, engineering, and research platform — not a generic school/university chatbot and not a medical product.
- Keep Munin as the underlying open-source project/technical foundation in repository documentation only; do not show "Munin" to end users except on an About/credits page.
- The same hosted product must open on laptop/desktop, tablet, and phone using the same account and cloud data.

## Reference screenshots supplied by the user
Use the two Doctor Heart AI screenshots only as visual/layout inspiration:
- A clean Arabic RTL login page with a dark navy top navigation bar, clear product identity, and a two-column hero/login composition.
- A dashboard with a light background, rounded white cards, top navigation, compact statistics, quick actions, and a large content area.
- Do not copy the Doctor Heart AI name, heart logo, medical illustration, or medical content. Replace all of it with computing and engineering imagery and content.

## Product promise
Arabic tagline: **مساعدك الذكي للهندسة والحاسوب والشبكات وتقنية المعلومات**.
English tagline: **Your AI companion for Computing, Networks, Engineering & IT**.

Hakim AI should help students understand concepts, solve technical problems step by step, write and debug code, design and troubleshoot networks, understand systems, conduct scientific research, and build practical projects. It must explain reasoning and assumptions, cite sources for research claims, and distinguish educational guidance from production/security-critical instructions.

## Core academic and technical domains
Organize content and tools around these domains:
1. Computer engineering: digital logic, electronics fundamentals, computer organization, microprocessors, embedded systems, and hardware/software integration.
2. Computer science and programming: programming languages, algorithms, data structures, object-oriented programming, software engineering, testing, and debugging.
3. Networks: TCP/IP, subnetting, routing, switching, VLANs, wireless networks, network design, protocols, and troubleshooting.
4. IT and systems: Linux and Windows administration, servers, virtualization, storage, databases, cloud platforms, and IT service management.
5. Cybersecurity: security fundamentals, defensive security, risk assessment, secure configuration, and authorized lab-based learning. Keep activities lawful and controlled; do not facilitate unauthorized access.
6. DevOps and infrastructure: Git, GitHub, CI/CD, containers, deployment, monitoring, and automation.
7. Data and AI: data analysis, machine learning, AI fundamentals, and practical model-building projects.
8. Technical research: scientific paper discovery, literature reviews, source evaluation, citation/reference exploration, PDF analysis, and cited Deep Research reports.

## Key student workflows
- Ask a technical question and receive a structured explanation from beginner to advanced level.
- Choose a study track (e.g. Networking, Programming, Cybersecurity, Linux/Cloud, Computer Engineering).
- Use a guided problem-solving mode: clarify the problem, show steps, explain why, and provide a way to verify the result.
- Use code help for explanation, debugging, tests, and project structure.
- Use network-design and troubleshooting guidance, including diagrams/configuration examples where supported.
- Upload lecture notes, books, PDFs, and lab sheets; ask questions grounded in those files with page/source references when available.
- Search scientific papers, compare sources, explore citations, and create a cited research report.
- Save projects, notes, code artifacts, research reports, and learning progress in the user's private workspace.
- Offer practical labs and project briefs with requirements, steps, expected results, and assessment criteria. Do not pretend to execute a simulator or hardware lab unless a real tool is connected.

## Login and dashboard
- Login screen: Hakim AI logo/wordmark, Arabic/English language support, secure sign-in, and the Arabic tagline above.
- Dashboard should show:
  - Continue learning / recent conversations.
  - Technical study tracks and subject shortcuts.
  - Programming and debugging workspace.
  - Network labs and troubleshooting workspace.
  - Scientific paper search and Deep Research.
  - Uploaded course files and personal knowledge base.
  - Projects, saved code/artifacts, reports, and progress.
- Main navigation: الرئيسية، المساعد الذكي، البرمجة، الشبكات، الهندسة الحاسوبية، الأمن السيبراني، البحث العلمي، ملفاتي، مشاريعي، التقارير، الإعدادات.
- Dashboard metrics must come from real stored data only; never show fabricated counts or fake activity.
- Support Arabic RTL and English LTR correctly, including code blocks, commands, IP addresses, and technical identifiers which must remain LTR.
- Desktop/laptop: use the full viewport with a polished header/sidebar and responsive multi-column workspace. The UI should feel like a professional engineering platform on a normal laptop browser.
- Mobile/tablet: compact navigation and responsive single-column layout without horizontal overflow.
- Accessibility: keyboard navigation, visible focus, sufficient contrast, semantic labels, and readable font sizes.

## Technical requirements
- Preserve the existing Munin research capabilities and routes; visual redesign must not remove working functionality.
- Use Bolt Cloud authentication and server-side functions for privileged operations.
- Gemini must be called from server-side functions only. Never expose Gemini API keys or backend service secrets in browser code or Vite variables.
- Keep existing retrieval, citations, PDF processing, user document isolation, MCP tools, and Deep Research operational during staged migration.
- Add technical-domain prompts and tools incrementally, with tests for correctness and access control.
- Do not claim a simulator, compiler, terminal, router emulator, or code execution environment exists unless it is actually implemented and safely sandboxed.
- Ensure the same published URL works on laptop and phone; localhost is only for local development.
- Do not claim deployment is live until Bolt hosting is published and tested from a separate device/browser.

## Bolt implementation instruction
Implement this specialist Hakim AI product identity and responsive desktop/mobile layouts in Phase 1. Rename visible branding to Hakim AI and replace medical imagery/content with computing, networking, and IT learning content. First inspect existing components, routes, data models, and research API contracts. Preserve all existing working routes and backend functionality. Do not reduce the product to a generic chatbot. Do not claim features are complete until end-to-end tests pass. Report exact files changed, migrations, secrets required, tests run, and remaining dependencies.


## Confirmed AI engine decision

The user selected option 1: Hakim AI is a specialized AI assistant product powered by Google Gemini, not a newly trained foundation model with its own weights.

- Gemini is the primary inference/model engine, called only from trusted server-side functions.
- Hakim AI owns the product identity, system instructions, conversation experience, user memory/context, tool orchestration, research workflows, and student workspace.
- Munin remains the research/retrieval and tool foundation where compatible; do not describe Gemini as replacing Munin's research engine.
- Do not attempt to train or host foundation-model weights as part of this Bolt migration.
- Implement and test a real end-to-end Gemini chat request before declaring the assistant operational.
- Use a configurable Gemini model identifier stored as server-side configuration; do not hard-code model assumptions throughout the application.
- The assistant must clearly distinguish model-generated explanations from retrieved sources and cite retrieved research sources when available.
