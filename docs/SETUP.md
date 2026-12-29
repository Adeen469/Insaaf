# Insaaf Setup Guide — Supabase + Cloudflare (dono free, card nahi)

## Hissa 1: Supabase (login + database + realtime)
1. https://supabase.com par free account banao (GitHub se login sabse easy).
2. "New project" -> naam `insaaf`, region **Mumbai (ap-south-1)** chuno.
   Database password majboot rakho aur kahin safe likh lo — chat me mat bhejna.
3. Project ban jaye to left menu **SQL Editor** kholo.
4. Repo ki `supabase/schema.sql` file ka poora text paste karke **Run** karo.
   (Isse tables + security rules ban jayenge.)
5. Left menu **Authentication -> Providers** me **Email** on rakho.
   Google login chahiye to Google provider baad me jodenge.
6. **Project Settings -> API** se do cheezein copy karo:
   - Project URL
   - anon public key
7. Vercel kholo -> insaaf project -> **Settings -> Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL` = Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = anon key
   - (AI ke liye) `GEMINI_API_KEY` = apni Gemini key
8. Vercel me **Redeploy** karo. Bas — login OTP se hone lagega,
   chat/call 6-digit room code se judega.

Note: anon key public hoti hai, isliye website me jaati hai — asal
security database ke RLS rules dete hain, jo schema me lage hain.
service_role key kabhi website/chat me mat daalna.

## Hissa 2: Cloudflare (security darwaza)
Abhi domain nahi hai, isliye ye hissa domain lene par hoga:
1. Domain lo (jo bhi registrar), phir https://dash.cloudflare.com par
   "Add a site" karke domain jodo (Free plan).
2. Registrar par Cloudflare ke diye nameserver laga do.
3. Cloudflare DNS me Vercel ki taraf record banao (Vercel domain
   jodte waqt exact value dega), proxy (orange cloud) ON rakho.
4. **Security -> Settings**: Security Level = Medium, Bot Fight Mode ON.
5. **SSL/TLS**: mode = Full (strict).
Iske baad DDoS/bot hamle Cloudflare par rukenge, website Vercel par
hi chalegi, data Supabase me rahega.

## Kaun kya karta hai
- Vercel: website + AI API
- Supabase: login, database, chat/call connection
- Cloudflare: DNS, DDoS/WAF protection, (baad me) badi file storage R2
- Messages/calls: end-to-end encrypted, koi server padh nahi sakta
