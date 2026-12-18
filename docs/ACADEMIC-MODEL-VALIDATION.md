# Academic Platform — Model Validation

This checklist separates a healthy web build from a working language-model connection. A successful frontend build does not prove that inference, retrieval, uploads, or research are operational.

## 1. Configure a model endpoint

Munin requires an OpenAI-compatible model endpoint. It does not bundle or host a language model.

Set these values in the deployment's private `.env` file (never commit credentials):

```dotenv
LLM_BASE_URL=http://<model-host>:<port>
LLM_MODEL_NAME=<served-model-name>
LLM_API_KEY=
```

For a hosted provider, set `LLM_API_KEY` privately. Use the provider's documented base URL and set `LLM_CHAT_COMPLETIONS_PATH` to the matching chat-completions path. The default path is `/v1/chat/completions`; some providers use a different path. Confirm that the endpoint supports chat completions and tool calling. The model name must exactly match the name served by the provider.

For local Ollama, ensure the endpoint is reachable from inside the retrieval container, not just from the host. For vLLM or another server, expose it only on a trusted private network.

### Google Gemini Developer API

Munin's chat client supports Google's OpenAI-compatible Chat Completions endpoint. Use this provider configuration in the private deployment `.env`:

```dotenv
LLM_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai
LLM_CHAT_COMPLETIONS_PATH=/chat/completions
LLM_MODEL_NAME=gemini-3.8-flash
LLM_API_KEY=<your Gemini API key>
LLM_THINKING_TOGGLE=0
LLM_THINKING_MODE=none
LLM_REASONING_EFFORT=
LLM_THINKING_BUDGET=0
SAMPLING_DEFAULT={"temperature":1.0,"top_p":0.95}
SAMPLING_CODE={"temperature":0.6,"top_p":0.95}
```

Create the API key in Google AI Studio and keep it private; do not commit it or paste it into chat. The separate path setting is required because Gemini's documented URL ends in `/openai/chat/completions`, whereas the default local OpenAI-compatible servers use `/v1/chat/completions`. The sampling examples intentionally omit Qwen/vLLM-only fields such as `top_k` and `min_p`. Verify model availability and quotas in your Google AI Studio project before deployment.



After changing model settings, restart/recreate the retrieval service using the deployment's Compose configuration.

## 2. Verify service health

On the backend host, run:

```bash
curl -fsS http://127.0.0.1:8080/health
curl -fsS http://127.0.0.1:8080/api/status
```

Expected: the retrieval health check succeeds, the model status reports `running`, and retrieval reports `ok`. If the model is unreachable, check the container-visible URL, port/firewall, model name, API key, and provider logs.

## 3. Run an end-to-end chat test

1. Sign in to the web UI.
2. Start a new conversation and ask: `Explain the difference between a hypothesis and a theory in 5 sentences.`
3. Confirm that tokens stream, the answer is relevant, and the conversation reloads with its messages intact.
4. Ask a simple calculation or request the supported Python tool through the UI. Confirm that tool execution is visible and the result is returned.
5. Switch Arabic and ask: `اشرح الفرق بين الفرضية والنظرية في خمس جمل.`
6. Confirm the answer is Arabic and the page direction is RTL; switch back to English and confirm LTR.
7. Upload a small, non-sensitive PDF, wait for ingestion, and ask a question whose answer is explicitly present in that PDF. Confirm the answer cites or refers to the uploaded source where the UI supports citations.
8. If deep research is enabled in the deployment, run a small research request and confirm progress and a final report artifact.

## 4. Record the result

Record the date, deployment mode, model/provider name (not its secret key), model endpoint reachability, health output, and pass/fail for each test above. Do not publish API keys, access tokens, private documents, or raw user data in issue reports.

## 5. Known limits

- CI currently validates the web UI lint, TypeScript production build, and unit/component tests. It does not contact a live model endpoint.
- A successful CI run is not an end-to-end deployment test.
- Research quality depends on the selected model, corpus, retrieval configuration, and tool-calling support. Do not treat generated output as verified fact without checking sources.
