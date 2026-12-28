# Attack prevention checklist (Maalik ki 14-attack list)

| # | Attack | Insaaf me prevention | Status |
|---|---|---|---|
| 1 | Script in username (XSS) | React auto-escape, `dangerouslySetInnerHTML` kahin nahi, tight CSP, server input control-char clean | Done |
| 2 | URL ki ID badli (IDOR) | Server par user data hi nahi abhi; auth phase me har record owner-check + RLS lazmi | Auth phase |
| 3 | /admin seedha | Koi admin route hai hi nahi (404); admin aayega to server-side role check | Done |
| 4 | API key browser mein | Keys sirf server env, browser bundle me nahi; AI call server route se | Done |
| 5 | AI ko "bhool jao" bolo (prompt injection) | System prompt me user content = data only, role/prompt reveal mana; output plain text render | Done |
| 6 | Signup pe admin (role escalation) | Signup hi nahi abhi; auth phase me role sirf server tay karega, client field ignore | Auth phase |
| 7 | ₹1 ka plan (price tamper) | Payment hi nahi abhi; aayega to price sirf server se, client amount kabhi trust nahi | Payment phase |
| 8 | Fake payment | Payment phase me webhook signature verify + server par order confirm | Payment phase |
| 9 | Coupon ×100 | Coupon hi nahi; aayega to atomic single-use + per-user limit server par | Payment phase |
| 10 | Order −1 item | Har numeric/input server validation (type, range, length); negative quantity reject | Done (API) |
| 11 | Login code guess | Login hi nahi abhi; auth phase me OTP rate-limit + lockout + expiry | Auth phase |
| 12 | DROP TABLE (SQL injection) | DB hi nahi abhi; DB phase me sirf parameterized queries/ORM, raw SQL string kabhi nahi | DB phase |
| 13 | Git mein .env | `.gitignore` me `.env*` (sirf `.env.example` allowed), secrets kabhi commit nahi | Done |
| 14 | selfie.jpg.php (upload RCE) | Vault allowlist PDF/JPG/PNG/DOCX + MIME check + double-extension reject + 10 MB limit; file server par execute kabhi nahi | Done |

Har phase ka gate: upar wala relevant attack test pass kiye bina feature "done" nahi.

## Dusri list — 32 attacks

| # | Attack | Prevention | Status |
|---|---|---|---|
| 1 | SQL Injection | DB nahi abhi; DB phase me parameterized queries/ORM only | DB phase |
| 2 | NoSQL Injection | DB nahi; phase me typed validation, operator objects reject | DB phase |
| 3 | XSS (Stored/Reflected/DOM) | React escape, no dangerouslySetInnerHTML, tight CSP, input clean | Done |
| 4 | OS Command Injection | Server par shell/exec kahin nahi, user input command me kabhi nahi | Done |
| 5 | Path Traversal | User input se file path banta hi nahi; static routes only | Done |
| 6 | SSRF | Bahar ki call sirf fixed Gemini/Groq URL par; model naam pattern-validated; user URL fetch nahi hota | Done |
| 7 | XXE | XML parser hai hi nahi; sirf JSON, size-limited | Done |
| 8 | SSTI | Template engine nahi; user input template me render nahi hota | Done |
| 9 | HTTP Header / CRLF | User input response header me kabhi nahi jata | Done |
| 10 | BOLA / IDOR | Server user-data nahi abhi; auth phase owner-check + RLS | Auth phase |
| 11 | Privilege Escalation | Admin/role hi nahi abhi; auth phase server-side role check har function par | Auth phase |
| 12 | Mass Assignment | API sirf named fields uthata hai (task/input/language), extra fields ignore | Done |
| 13 | Webhook/Payment Spoofing | Payment nahi abhi; phase me signature verify + server confirm | Payment phase |
| 14 | Race Conditions | State-changing server action nahi abhi; phase me atomic ops/idempotency | DB phase |
| 15 | Open Redirect | User param se redirect hota hi nahi | Done |
| 16 | Brute Force | API rate-limit abhi; login phase me lockout + backoff | Partial/Auth |
| 17 | Credential Stuffing | Login nahi abhi; phase me rate-limit, breach-password check, MFA option | Auth phase |
| 18 | Session Hijacking | Session hi nahi abhi; phase me httpOnly+Secure+SameSite cookie | Auth phase |
| 19 | Weak Session/Token Forgery | Token hi nahi abhi; phase me server-signed, expiry, rotation | Auth phase |
| 20 | CSRF | POST same-origin check; auth phase me SameSite + CSRF token | Done/Auth |
| 21 | Account Enumeration | Account hi nahi abhi; phase me generic responses | Auth phase |
| 22 | Clickjacking | X-Frame-Options DENY + frame-ancestors none | Done |
| 23 | MitM / SSL Stripping | HSTS (2 saal, includeSubDomains), HTTPS only | Done |
| 24 | MIME Sniffing | X-Content-Type-Options nosniff har response par | Done |
| 25 | CORS Misconfiguration | Koi CORS allow header nahi; cross-origin POST band | Done |
| 26 | Malicious Script Loading | CSP default-src self; bahar ka script/style/font load hi nahi hota | Done |
| 27 | SRI Tampering | External resource hai hi nahi (fonts self-hosted); SRI ki zaroorat hi nahi | Done |
| 28 | Vulnerable Dependencies | Minimal deps (Next/React only); har phase me npm audit + update gate | Ongoing |
| 29 | Secret Leaks in Git | .gitignore .env*, keys sirf Vercel env, kabhi commit nahi | Done |
| 30 | Stack Trace Disclosure | Generic error codes only, internal detail kabhi response me nahi | Done |
| 31 | Malicious File Upload | Vault allowlist + MIME + double-ext reject + 10 MB; server execute nahi | Done |
| 32 | App-DoS / ReDoS | Body 32 KB, input length caps, rate-limit, simple regex only, AI timeout 30s | Done |
