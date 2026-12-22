# Munin on Bolt Cloud — migration plan

Status: architecture decision and implementation checklist. This document does not claim that the Docker research stack has already been ported.

## Decision

Use Bolt Cloud for the public web application, managed database, authentication, file storage, server functions, secrets, and hosting. Keep the existing Munin retrieval/research engine behind a private, authenticated API until each capability has a tested Bolt-compatible replacement.

This is intentionally a staged migration. The current repository is a Docker Compose monorepo, not a Bolt-native application. The backend includes long-running Python workflows and services that are not equivalent to Bolt Edge Functions.

## Existing capabilities that must remain

- Chat with streaming responses (SSE), conversation history, per-user isolation, and task execution traces.
- Scientific paper search and retrieval, hybrid/vector search, citation and reference graph, author networks, and paper metadata.
- PDF upload, parsing/ingestion, document indexing, and retrieval over a user's own files.
- Deep Research planning, progress updates, and cited report artifacts.
- MCP tools including web/paper search and the Python execution sandbox.
- Authentication, user roles, API keys, quotas, usage logging, and admin controls.

A migration is not complete until each item has a working implementation and an acceptance test.

## Target architecture

### Bolt Cloud
- Host the React/Vite web UI.
- Use Bolt Cloud Authentication for sign-in and session management.
- Use the Bolt-managed Postgres database for users' app metadata, conversations, messages, projects, usage, and job metadata, with Row Level Security on every user-owned table.
- Use Bolt file storage for user uploads and generated report artifacts.
- Use server/edge functions as the only public server-side entry points for Gemini and private Munin services.
- Store Gemini and service credentials only in server-side Secrets. Never put API keys in Vite variables or browser code.

### Research compute service (temporary compatibility layer)
- Keep the current Python retrieval service, Qdrant, Neo4j, GROBID, SearXNG, and sandbox on a container-capable host while the Bolt frontend is connected.
- Expose only the retrieval API through a private or authenticated service-to-service connection. Do not expose Qdrant, Neo4j, sandbox, or internal service ports publicly.
- Preserve the current API contract in `shared/docs/BACKEND-API.md` while replacing authentication headers with verified Bolt session claims at the trusted gateway.
- Long-running ingestion and Deep Research jobs must run in a durable worker/queue, not in a short-lived browser request or an edge function whose execution window may end.

### Gemini
- Route model calls through a server-side provider adapter.
- First integration target: Gemini API using the supported OpenAI-compatible interface only after verifying tool/function calling, streaming, structured outputs, and token limits against Munin's actual request shapes.
- Keep model name and API key configurable as server-side secrets/configuration.
- Do not assume that changing `LLM_BASE_URL` alone is sufficient: Munin has model-role routing and many internal model calls. Run compatibility tests before switching production traffic.
- Keep the provider adapter isolated so another OpenAI-compatible model can be configured later.

## Migration phases

### Phase 0 — protect the working baseline
- Keep `academic-platform` unchanged.
- Work only on branch `bolt-cloud-migration`.
- Preserve the existing Docker deployment and API contract until replacement tests pass.

### Phase 1 — Bolt-ready application shell
- Import this GitHub repository/branch into Bolt.
- Build a Bolt-native app shell around the existing React UI, keeping its chat, search, research, upload, admin, and settings routes.
- Add Bolt auth/session integration and server-side API proxy functions.
- Add database migrations and RLS policies for user profiles, conversations, messages, projects, uploads, research jobs, artifacts, and usage.
- Add storage buckets with private-by-default access and signed upload/download flows.
- Do not expose Gemini credentials or trusted backend tokens in client code.

### Phase 2 — Gemini adapter
- Add a server-only Gemini adapter.
- Add tests for normal chat, tool/function calls, streamed output, retries, provider errors, and per-user quota accounting.
- Test every Munin model role used by chat, retrieval, agents, titles, summaries, and Deep Research.
- Switch one workflow at a time; retain a rollback path to the current model endpoint.

### Phase 3 — preserve research workflows
- Connect Bolt-authenticated users to the compatibility research API.
- Map verified Bolt user IDs to Munin user keys on the server; never trust a user ID supplied in request JSON.
- Keep PDF parsing, embeddings, graph operations, MCP tool execution, and Deep Research in durable workers until an equivalent managed implementation is proven.
- Persist job status and artifacts in the database/storage, and stream progress to the UI.

### Phase 4 — gradual native migration
- Evaluate Postgres + pgvector for vector retrieval and relational citation edges for graph queries.
- Migrate one search capability at a time with result-quality comparisons against the current Qdrant/Neo4j implementation.
- Retain GROBID or a validated replacement for scholarly PDF structure extraction.
- Remove old services only after parity tests, data migration verification, and rollback planning.

## Security requirements

- All user-owned rows must have RLS policies based on the authenticated session.
- All privileged operations must verify the session and role inside the server function.
- Gemini keys, service tokens, SMTP credentials, and admin secrets are server-side secrets only.
- Uploads and artifacts are private by default; downloads use short-lived signed URLs.
- Rate limits and quotas are enforced server-side, not in React.
- Logs must not include API keys, full prompts, private uploaded text, or authentication tokens.
- The browser must never call internal Qdrant/Neo4j/GROBID/sandbox endpoints directly.

## Acceptance checklist

- [ ] User can sign up/sign in and cannot read another user's data.
- [ ] Chat works with Gemini and streams incrementally.
- [ ] Tool/function calling works for the tools enabled in Munin.
- [ ] Scientific paper search returns source metadata and usable citations.
- [ ] Hybrid/vector search and citation graph functions pass parity tests.
- [ ] PDF upload, parsing, indexing, and user-document retrieval work.
- [ ] Deep Research runs asynchronously, streams progress, and saves a cited report.
- [ ] MCP web/paper search and Python sandbox are permission-checked.
- [ ] Admin roles, API keys, quotas, and usage logs work.
- [ ] Secrets are absent from built frontend assets and browser network responses.
- [ ] A rollback to the previous backend/model configuration is documented and tested.

## First Bolt prompt

Import the `bolt-cloud-migration` branch. Start with Phase 1 only. Inspect the existing React/Vite application and API contract before changing code. Keep the current visual identity and all existing routes. Create Bolt Cloud authentication, Postgres schema/migrations with strict RLS, private storage buckets, and server-side proxy functions. Do not rewrite or delete the Python research backend, do not replace Qdrant/Neo4j yet, do not put any API key in frontend code, and do not claim a feature is complete until it passes an end-to-end test. Produce a migration report listing implemented files, database migrations, secrets required, tests run, and any remaining external service dependency.
