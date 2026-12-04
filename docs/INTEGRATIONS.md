# Integration status
Gemini: local-only fixed seed adapter + mock tests. Default disabled; live provider not called. Verify eligible model and Free Tier via https://ai.google.dev/gemini-api/docs/pricing before activating. Set secrets in OS environment or `.env.local` using `node --env-file=.env.local server.mjs` (do not commit). Local cap is not durable across restarts; do not expose on public host.

Supabase: schema proposal only. Separate approved Supabase project; apply schema only after Owner approval and verify RLS deny/allow for two authenticated users. No service_role key. Use authenticated User access token from a dedicated synthetic account. CLI: `node --env-file=.env.local supabase/sync.mjs list`; `node --env-file=.env.local supabase/sync.mjs save ./synthetic-report.json`. The latter writes externally, requires explicit Owner approval. Review report for synthetic-only content; marker is not a data-loss prevention control. No cloud tests performed.

Google Drive: manual export; no OAuth. GitHub/Vercel: independent local Git roots, static configuration, no push or deploy.

## Multi-provider and database isolation update — 4 December 2026

Server-only providers: Gemini, Groq, OpenRouter (`:free` or `openrouter/free` only), local Ollama (fixed loopback). Set `AI_PROVIDER` and optionally `AI_FALLBACK_PROVIDER` to one distinct provider. Set `AI_FREE_TIER_CONFIRMED=true` only after verifying the account/model is free and billing is disabled. This is an operator assertion, not automatic billing verification. Default AI disabled; never enable the local demo endpoint on a public server. No live API tests; tests use fake fetchers. Ollama is local-only. No provider can change engine outputs. Fallback has at most two total provider attempts.

CASC database URL pinned to `https://hnuepwpcnrprzkzhelgc.supabase.co`; each product writes only its own table, with product discriminator and owner RLS. E-GOTO never targeted. Shared Auth and database are logical isolation, not separate physical instances or app-specific authorization. `schema.sql` is reference only; do not rerun against existing tables. Synthetic marker is not proof that data is synthetic. Use only reviewed synthetic reports. No live session or actual key tested.

Official docs: https://console.groq.com/docs/rate-limits ; https://openrouter.ai/collections/free-models/ ; https://docs.ollama.com/api/chat ; https://ai.google.dev/gemini-api/docs/pricing .
