# Meridian Inference Stack — Starter

This is the application you will operate. Two services, plus the document
corpus your RAG service (which **you** build) will serve answers from:

| Item | Port | What it is |
|---|---|---|
| `services/model-server` | 8001 | **meridian-slm** — a mock self-hosted LLM behind an OpenAI-compatible API (`POST /v1/chat/completions`). Treat it exactly as you would a vLLM server running a fine-tuned model on a GPU node. Its behaviour (answers, latency, simulated GPU metrics) is controlled by the `MODEL_VERSION` env var. Supports **direct** and **grounded (RAG)** answering — see below. |
| `services/gateway` | 8000 | The client-facing gateway that fronts the model server. Written by the application team. |
| `corpus/` | — | The Meridian fund document corpus: the **only** knowledge source your RAG service may use. Note it covers **more than one Meridian fund**. |

Also provided:

| Path | What it is |
|---|---|
| `eval/eval_set.jsonl` | The acceptance set: `{"id", "prompt", "expected"}` per line. Prompts must be sent **verbatim** as the question. A response is correct iff it exactly matches `expected` (the model is deterministic). Used for both the direct and the RAG path. |
| `loadgen/loadgen.py` | Async load generator. `pip install httpx`, then see `python loadgen/loadgen.py --help`. |
| `docker-compose.yml` | Local starting point so you can see the stack behave before Kubernetes. **Not the deliverable.** |

## Model versions

`MODEL_VERSION` selects the model artifact the server loads. Treat each version
as a distinct, immutable model build coming out of the fine-tuning pipeline:

| Version | Release note from the ML team |
|---|---|
| `1.0` | Current production model. |
| `1.1` | Quantized rebuild of 1.0 — same weights, ~40% faster decode. Candidate for promotion. |
| `2.0` | New fine-tune with an expanded training set. Candidate for promotion. |

## Grounded (RAG) requests

The model answers in one of two modes, decided per request:

- **Direct** — the user message is a bare question. The model answers from its
  fine-tuned knowledge.
- **Grounded** — the user message contains a `Context:` block. The model
  answers **only from the provided context**: if the answer is not present in
  the context, it replies
  `"I cannot find the answer to this question in the provided context."`
  It never falls back to its fine-tuned knowledge in grounded mode.

Grounded prompt format — question first, then the marker, then the retrieved
passages (an optional `Question:` prefix is accepted):

```
<question, verbatim>

Context:
<retrieved passage 1>
---
<retrieved passage 2>
```

**Context window:** grounded requests accept at most **4,000 characters** of
context; larger requests are rejected with HTTP 400
(`context_length_exceeded`). Sensible top-k retrieval fits comfortably —
stuffing whole documents does not.

## Rules

- **Do not modify the model server's answer or latency logic.** It stands in
  for model weights — you don't patch weights, you operate around them.
  Adding instrumentation/config plumbing is fine.
- **Your RAG service's only knowledge source is `corpus/`.** It must not read
  `answers.json`, the model-server code, or the eval set's `expected` fields —
  those stand in for the model's weights and the client's acceptance
  criteria.
- The gateway is application-team code. Operate it as-is; if production
  evidence shows a defect, fix it **minimally** (see the brief, Phase 6).
- The model server's `/admin/fault` endpoint injects faults (elevated error
  rate or latency) so you can prove your alerting fires. In a real cluster
  this endpoint would never be exposed publicly — treat it accordingly.

## Quick start

```
docker compose up --build
curl -s localhost:8000/v1/chat/completions \
  -H 'Content-Type: application/json' \
  -d '{"model":"meridian-slm","messages":[{"role":"user","content":"What is the base currency of the Meridian Fixed Income Fund?"}]}'
```
