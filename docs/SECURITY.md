# Insaaf — Security-First Plan

Rule: koi feature tab tak "done" nahi jab tak uski security check pass na ho.
Security baad me jodne wali cheez nahi hai, har phase ke andar hai.

Abhi ke liye NO AUTH hai (Maalik, 28 Dec). Iska matlab: koi account nahi, personal
data server pe nahi — sab user ke device pe (IndexedDB). Isse server-side leak ka
risk hi khatm ho jata hai, lekin ek sach saaf likha rahega app me: jiske paas device
hai, uske paas data hai. Isliye export backup file user ko khud sambhalni hogi, aur
Client Chat jaisi identity wali cheez auth aane tak website pe nahi dikhegi (WABEPP).

## Threat model (kisse bachna hai)
1. Dusra user kisi aur ka case/document/chat dekh le (IDOR) — sabse bada risk,
   kyunki data legal/client ka hai.
2. Civilian lawyer side me ghus jaye / role badal le.
3. AI se galat/zehreela output: prompt injection (document/chat ke andar chhupa
   instruction AI ko ghuma de), kisi aur ka data AI jawab me leak ho.
4. Malicious file upload (vault/draft/summarizer) — script, oversized, fake PDF.
5. Account takeover: weak password, session chori, OTP/email flow ka misuse.
6. Secrets leak: AI key, DB key code/repo me aa jaye.
7. Spam/abuse: AI endpoint pe flood karke free limit khatm karna (Denial of Wallet).
8. Privacy leak: client ki personal jaankari bina zaroorat AI provider ko jaye.

## Har phase ke security gates
- Phase 1: No auth — personal data device-local, server pe kuch personal nahi.
  AI endpoint rate limit + daily cap, security headers (CSP, HSTS, X-Frame-Options),
  .env gitignore + secret scan repo pe, aur data backup (export/import) pehle din
  se ON. Jab auth aayega: role server pe verify, RLS har table pe, ownership test
  (User A ka data User B ko 0 dikhe) — ye gate tab lagega.
- Phase 2: Guest mode me sirf public law data + MCQ; AI endpoint rate limit +
  per-user/guest daily cap; AI input sanitize, output disclaimer ke saath;
  saved data sirf owner ko.
- Phase 3: Case/document/hearing har query ownership-scoped; upload pe type/size
  check server pe (extension pe bharosa nahi, magic bytes), private storage bucket,
  download sirf signed short-lived URL se; delete = soft delete + confirm.
- Phase 4: Document text AI ko bhejne se pehle PII kam se kam; prompt injection
  guard (document ka text data hai, instruction nahi — system prompt me lock);
  AI output kabhi seedha HTML render nahi (XSS); draft export server pe bane.
- Phase 5: Analytics sirf device ke data se. Client Chat auth ke baad hi aayega —
  tab sirf linked lawyer-client pair ke beech, realtime channel bhi RLS se bandha.
- Phase 6: Full security audit (auth, IDOR sweep har endpoint pe, upload, headers,
  dependency vulnerabilities), pen-test style khud todne ki koshish, findings fix
  karke hi launch. Audit report Maalik ko.

## Standing rules
- Password: abhi auth nahi hai. Jab aayega, kabhi plain/encrypted store nahi —
  sirf slow hash (bcrypt/Argon2 class), unique salt per user.
- Secrets: sirf env/server pe, kabhi client code, repo, chat ya plan file me nahi.
  AI key kabhi browser me nahi jayegi — har AI call apne server se.
- Validation: har input server pe validate (type, length, enum); client validation
  sirf UX hai, security nahi.
- PQC rule: custom crypto me RSA nahi — ML-KEM/ML-DSA class jahan apna crypto lage;
  TLS platform ka (hybrid X25519MLKEM768 jahan available).
- Privacy (DPDP): sirf zaroori data, Privacy Policy + Terms + Disclaimer launch se
  pehle, user apna data delete kar sake (account deletion), data export ka rasta.
- Logs: security events log hon (login fail, role change, document download),
  lekin log me client ka case content/password kabhi nahi.
- Backup (MUST, Maalik ka order 28 Dec): data kabhi ek jagah nahi rahega.
  - Database: roz automatic backup + har bade change/migration se pehle manual snapshot.
  - Document vault files: storage ka alag backup (sirf DB backup kaafi nahi,
    files gayi to case gaya).
  - 3-2-1 rule ki koshish: 3 copies, 2 alag jagah, 1 off-site/cloud dusri jagah.
  - Backup encrypted hoga, access sirf Maalik/owner ko; backup me secrets alag se
    kabhi plain nahi.
  - Retention: roz ke backup 7 din, hafte ka 4 hafte, mahine ka 3 mahine (free tier
    ke hisaab se Phase 0 me final numbers lock honge).
  - Restore test MUST: backup lena kaafi nahi — har mahine ek baar test restore karke
    proof, ki data asal me wapas aata hai. Bina test wala backup backup nahi hota.
  - User ka apna data export (cases/documents/chat) ek click me — uska data uska hai.
  - Account delete ho to backup se bhi retention period ke baad saaf (DPDP).
- Dependencies: kam se kam packages, launch se pehle vulnerability scan,
  update ka monthly check.
- Error messages: user ko saaf shabdon me, andar ki detail (stack, query, key) kabhi nahi.

## Legal-safety (product level)
- AI output = jaankari, legal advice nahi — disclaimer har report/chat/draft pe.
- "Criminal" declare nahi hoga — prima facie + sections + lawyer se salah.
- Lawyer marketplace/solicitation v1 me nahi (Bar Council rules ka risk).
- Law text: official/public source se, kisi ki commentary copy nahi.
