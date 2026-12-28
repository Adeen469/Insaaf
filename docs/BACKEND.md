# Insaaf Backend

Auth abhi nahi hai (Maalik ka order: authentication baad me). Data abhi device-local hai.

## API routes
- `GET /api/health` — service + AI configured hai ya nahi
- `GET /api/laws?q=&kind=all|article|bns|ipc` — law search (abhi sample dataset)
- `POST /api/ai` — `{ task, input, language }`, task: assistant | who-is-criminal | summarizer | recommender | draft

## Security
- API keys sirf server environment me, browser ko kabhi nahi
- POST sirf same-origin; body 32 KB limit; har task ki input length limit; language allowlist (24)
- Rate limit: AI 10/min/IP, baaki 60/min/IP (serverless per-instance; auth ke baad Redis)
- Prompt injection guard: user content data hai, instruction nahi; AI kisi ko criminal declare nahi karega
- Generic errors, user content log nahi hota, responses no-store
- Headers: CSP, HSTS, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy

## AI chalu karna (Maalik ke steps)
1. Gemini API key banao (Google AI Studio) aur/ya Groq key
2. Vercel > insaaf project > Settings > Environment Variables me `GEMINI_API_KEY` (aur chaaho to `GROQ_API_KEY`) daalo
3. Redeploy karo. Key na ho to AI saaf "not configured" bolega, jhootha jawab nahi dega

## Baad me
- Authentication (slow hash bcrypt/Argon2, unique salt) + DB + ownership checks (IDOR band)
- Asal law dataset (India Code bare text) + RAG citations
- Client Chat sirf auth ke baad
