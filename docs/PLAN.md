# Insaaf — Pura Plan (0 se)

Status: PLAN ONLY. Coding tab shuru hogi jab Maalik bolega.
Repo: Adeen469/Insaaf (abhi empty)
Source: Maalik ka PRD (PRD_-_Lawyer.txt, 28 Dec 2026 ko diya)

## 1. One-sentence pitch
Insaaf ek dual-sided legal platform hai: aam aadmi (Civilian) apni situation samajh sakta hai
(Who is Criminal analysis, Constitution/law seekhna, AI assistant) aur Lawyer apni puri
practice ek jagah chala sakta hai (cases, hearings, documents, AI tools, client chat).

## 2. Users
- Civilian: phone-first, law nahi jaanta, "mere saath jo hua usme galti kiski hai / kaunsa
  section lagega / mera haq kya hai" — simple bhasha me jawab chahiye.
- Lawyer: desktop + phone, roz ke cases/hearings/documents manage karna hai, time bachana hai.

## 3. Bade decisions (plan me lock, Maalik badal sakta hai)
1. Website pehle (responsive + PWA), APK baad me. WABEPP: jo website pe kaam nahi karta,
   wo website pe dikhega bhi nahi.
2. Abhi ke liye NO AUTH (Maalik, 28 Dec): login/signup nahi hoga. Landing pe sirf
   Civilian / Lawyer select hoga. Saara personal data user ke apne device pe rahega
   (IndexedDB), server pe sirf public law data aur AI call jayegi. Auth baad me
   alag phase me aayega jab Maalik bolega — tab data account se jud jayega.
3. Teen chat (AI Assistant / Learn by AI / My Assistant) ek hi Assistant hoga, modes ke
   saath: "Samjhao" (law seekhna) aur "Meri madad" (personal situation). History ek jagah.
4. AI kabhi "ye criminal hai" declare nahi karega. Output hamesha: prima facie kya lagta
   hai, kaunse sections/articles lag sakte hain, agla step kya ho sakta hai + disclaimer
   "ye legal advice nahi hai, lawyer se salah lo".
5. Lawyer-client matching/marketplace v1 me NAHI (Bar Council advertising/solicitation
   risk). Client chat sirf lawyer ke apne bulaye hue client ke saath.
6. Sab free-tier pe: koi card nahi, koi paid service nahi (reminder = browser notification
   + in-app alert, PRD ke hisaab se).
7. Security first (Maalik ka standing order): har feature tabhi done jab uski security
   check pass ho — detail SECURITY.md me, har phase ka gate wahi hai.
8. Data backup MUST (Maalik, 28 Dec): DB + document files dono ka automatic backup,
   alag jagah copy, aur mahine me ek restore test. Detail SECURITY.md me.
9. Language (Maalik, 28 Dec): app India ki har badi language me rahega — 22 scheduled
   languages + English + Hinglish = 24 languages. Settings me dropdown se pure app
   ki language change hogi (landing + dono side ke sidebar me). Saath me toggle:
   'AI history bhi translate karo' — ON ho to purani AI chats bhi chuni hui language
   me dikhengi (original hamesha save rahega, translation uske upar layer hai),
   OFF ho to purani chats original language me rahengi aur sirf naye AI jawab chuni
   hui language me aayenge. User ka apna data (case naam, documents) kabhi
   auto-translate nahi hoga. Law ka bare text original rahega, explanation chuni
   hui language me milegi. Urdu/Kashmiri/Sindhi ke liye RTL layout. UI strings ek
   hi jagah (lib/i18n.ts) — nayi language = naya translation block; jo string abhi
   translate nahi hui wo English me dikhegi, galat translation kabhi nahi.
   Saari 24 languages ke UI translations ready hain (28 Dec, Maalik ke order par):
   landing, settings, sidebar, section naam, headings, disclaimer AUR screen ke
   andar ke saare text (MCQ, forms, placeholders, buttons, tables, empty states)
   har language me badalte hain. Law dataset ka content (bare text + explanation)
   backend/law-data phase me language ke hisaab se aayega. Kuch chhoti languages
   (Kashmiri, Bodo, Santali, Sanskrit) ke legal shabdon ka native review launch
   se pehle hoga.

## 4. Phases (har phase ke baad screenshot + Maalik ki approval, fir agla)

### Phase 0 — Plan lock (abhi)
- Ye plan approve, neeche wale open decisions ke jawab.
- Design reference: 2-3 screenshots jo Maalik ko pasand hon (legal/professional look).
- Law data ka source decide: Constitution articles + BNS sections + IPC→BNS mapping ka
  curated seed (pehle sabse zyada use hone wale ~100-150 provisions, fir badhayenge).
  Kisi ki copyrighted commentary copy nahi hogi; explanation apni simple bhasha me.
- Done: plan + decisions lock.

### Phase 1 — Skeleton + Design system + Local data (no auth)
Screens: Landing (I am a Civilian / I am a Lawyer), dono side ke khaali
shell (sidebar open/close, dashboard placeholder). Login/signup NAHI hai abhi.
- Role select landing se, device pe yaad rahega; kabhi bhi badal sakta hai.
- Design tokens lock: 1 primary + 1 accent color, fonts, radius, spacing; light theme v1.
- Security base: personal data server pe jayega hi nahi (device-local), AI endpoint
  pe rate limit + daily cap, server-side validation, secrets sirf env me,
  .env gitignore me pehle din se. Backup: data export/import file pehle din se.
- Done: dono role apne shell tak pahunche, data device pe save ho, export file se
  dusre device/browser me wapas aa jaye (test se proof).

### Phase 2 — Civilian MVP (pehchan wala hissa)
Sidebar: Dashboard, Law Search, AI Assistant, Case Tracker, Memory Bank.
Dashboard 3 cards: Who is Criminal, Learn about Constitution, My Assistant.
1. Who is Criminal: MCQ flow (kya hua, kitne log, kisne kya kiya) + har sawal pe
   "apne shabdon me likho" text option → AI analysis (prima facie + sections + next step
   + disclaimer) → usi context pe AI se chat.
2. Learn about Constitution:
   - Learn by Self: debounced search, filter/sort, horizontal cards (law title, IPC chip,
     Article chip, BNS chip, Ask AI button) → detail page (title, chips, simple
     explanation, Ask AI) → Ask AI se chat (us law ke context me, permanent memory nahi).
   - Learn by AI: Assistant ka "Samjhao" mode, chat history sidebar me save.
3. My Assistant: Assistant ka "Meri madad" mode, history save.
4. Case Tracker (PRD me undefined tha — plan): civilian apna case/hearing date note karke
   track kare (title, court, next date, notes, reminder). Lawyer se link nahi v1 me.
5. Memory Bank (PRD me undefined tha — plan): saved laws, saved AI answers, Who-is-Criminal
   reports — ek jagah bookmark library.
- Done: bina login MCQ pura karke report le; law search/detail/Ask AI chale;
  history + memory bank device pe save ho. Mobile 360px pe sahi dikhe.

### Phase 3 — Lawyer core
Sidebar: Case Management, Hearing & Reminder Manager, Legal Document Vault,
AI Case Summarizer, Smart Section Recommender, Draft Generator, Client Chat, Analytics.
1. Case Management (PRD exact): header + Add New Case + global search + alerts bell
   (upcoming hearing / urgent / document missing), 4 cards (Total, Active, Upcoming
   Hearing, Closed), filters (Status, Court, Date range, Client search), table
   (Case ID, Client, Title, Court, Next Hearing, Status badge, Actions View/Edit/
   Delete/Documents), badge colors Pending yellow / Hearing blue / Closed green /
   Urgent red, Add Case modal (client, title, type, court, case number, filing date,
   next hearing, opponent, description, priority), Case detail tabs
   (Overview, Hearings, Documents, Notes).
2. Hearing & Reminder Manager: title + aaj ki date + reminder count + Add Hearing,
   summary cards (Next Hearing, This Week, Missed), list search/filter/sort,
   desktop table / mobile cards, List/Calendar toggle, Add Hearing modal
   (case, client, court, date, time, reminder timing, notes), browser + in-app reminder,
   empty state + CTA.
3. Document Vault: upload, search, filter (case/client/type), grid/list
   (name, case tag, date, view/download/delete/rename), PDF/image preview panel,
   auto-tag case/client se, empty state.
- Done: lawyer case bana ke hearing laga ke document jod sake; reminder time pe aaye;
  data sirf usi device pe rahe, export backup ban jaye.

### Phase 4 — Lawyer AI tools
1. AI Case Summarizer: text paste / document upload → structured summary
   (key facts, parties, important sections, conclusion), model select dropdown,
   copy/download/speak, alag chat history.
2. Smart Section Recommender: scenario text → relevant IPC/BNS/Article cards
   (number, title, kyu apply hota hai) + View full law + Ask AI.
3. Draft Generator: AI tab (notice/affidavit/agreement, details → editable draft) +
   Manual tab (rich text editor + templates), export PDF/DOCX/Copy.
- Har AI output pe disclaimer; AI key sirf server pe; per-user daily limit (free tier bache).
- Done: teeno tool real case text pe sahi structured output dein, galat input pe saaf error.

### Phase 5 — Analytics (Client Chat auth ke baad)
Note: Client Chat bina auth/identity ke surakshit nahi ban sakta, isliye WABEPP ke
hisaab se wo website pe dikhega hi nahi jab tak auth wala phase na aaye.
1. Analytics: summary cards (total/active/upcoming/monthly activity), charts
   (cases per month, success ratio, workload), date-range filter. Data apne DB se.
- Done: analytics ke number case data se match karein.

### Phase 6 — Hardening + Launch
- Security audit (auth, RLS/IDOR, upload type/size, rate limit, headers), legal pages
  (Privacy, Terms, Disclaimer — DPDP ke hisaab se), SEO (landing + law pages indexable),
  performance (Lighthouse mobile 90+ target), accessibility basics.
- Deploy free tier pe, live verify screenshot ke saath. Push sirf Maalik ke word pe, main pe.
- Done: live URL pe dono role ka pura flow Maalik khud test karke pass bole.

## 5. NOT building yet (v2 list)
- Lawyer marketplace / civilian ko lawyer dhundhna, payment/billing, e-filing,
  court cause-list auto-fetch, WhatsApp reminders, OCR, AI case prediction,
  multi-lawyer firm roles, native APK (website stable hone ke baad).

## 6. Stack (proposal, Phase 0 me lock)
- Next.js (App Router, TypeScript) + Tailwind — ek hi codebase civilian + lawyer.
- Abhi NO AUTH, isliye database server pe nahi: personal data device pe IndexedDB me,
  law dataset app ke saath/public. Supabase (Postgres + Auth + Storage + RLS) tab
  aayega jab auth wala phase shuru hoga.
- AI model (28 Dec, Maalik ka order: law ki detailed info wala model; neeche wala
  RAG route abhi PROPOSAL hai, Maalik ka final decision pending hai): Insaaf ka
  apna legal brain RAG se banega — official law dataset (Constitution, BNS, BNSS,
  BSA, IPC mapping, India Code source) embeddings ke saath, aur bada model
  (Gemini Flash primary, Groq gpt-oss-120b fallback) sirf retrieved section se
  jawab dega, citation ke saath. Sirf fine-tune pe bharosa nahi (section
  hallucination ka risk zyada hai). Baad me apna LoRA fine-tune (Qwen 7B class,
  Hinglish legal Q&A) pretrained model me merge karke 'Insaaf model' ban sakta
  hai — behavior/style ke liye, knowledge hamesha RAG dataset se. Privacy note:
  Gemini free tier ka data Google product improve karne me use ho sakta hai —
  lawyer ke confidential client document free tier pe bina naam/detail hataye
  nahi jayenge, UI me warning rahegi.
- Hosting: Vercel free (lock, 28 Dec — Next.js zero-config, Maalik pehle se use karta hai; Cloudflare sirf DNS/domain ke liye baad me sochenge). Domain baad me (bina card wala rasta pehle check hoga).
- Password: abhi auth hi nahi hai. Jab auth aayega, slow hash (bcrypt/Argon2 class)
  unique salt ke saath — plain/encrypted kabhi store nahi hoga.
- PQC rule: custom crypto me RSA nahi; TLS platform ka hybrid jahan mile.

## 7. Data model (summary — detail SCHEMA.md me)
users(role), laws, law_mappings(ipc↔bns), chats, messages, saved_items(memory bank),
criminal_reports, civilian_cases, cases, hearings, documents, notes, drafts,
client_links, client_messages, reminders, ai_usage(daily limit).

## 8. Risks
- AI galat section bole → output me "lag sakte hain" bhasha, law card se verify ka link,
  disclaimer har jagah. Law explanation dataset se, AI sirf samjhaye.
- Scope phir badhe → phase gate: naya feature v2 list me, current phase band nahi hoga.
- Free AI limit khatm → per-user daily cap + queue/error saaf shabdon me.
- Client data leak → RLS + ownership test har phase ke Done me shamil.

## 9. Timeline (assumption: papers ke baad shuru, roz ka fixed time Maalik decide karega)
Phase 1: ~1 hafta. Phase 2: ~2 hafte. Phase 3: ~2 hafte. Phase 4: ~1-2 hafte.
Phase 5: ~1 hafta. Phase 6: ~1 hafta. Beech me 20% buffer. Ye estimate hai, vaada nahi —
har phase ke end pe asli progress dekh ke agla estimate sudhrega.

## 10. Success metric (launch)
- Civilian: 50 Who-is-Criminal reports pure hon pehle mahine me.
- Lawyer: 5 lawyer apne asli cases daal ke hearing reminder use karein.
- Dono flow bina rukawat mobile pe chalein.

## 11. Maalik ke open decisions
1. Website pehle (PWA) — theek hai ya seedha app?
2. ~~Civilian guest mode~~ — decide ho gaya: abhi ke liye no auth (28 Dec).
3. ~~Bhasha~~ — decide ho gaya: 24 languages, Settings dropdown, Hinglish included,
   AI history translate toggle ke saath (28 Dec).
4. Koi hackathon/deadline hai jiske hisaab se phase order badle?
5. Design reference screenshots (2-3) jo look pasand ho.
