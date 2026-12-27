# Insaaf — Data Model (plan, coding se pehle lock hoga)

Har table pe: id, created_at, updated_at, aur owner column pe RLS
(user sirf apni rows dekh/badle sakta hai). Laws public-read honge.

- profiles: user_id, role (civilian|lawyer), name, phone?, language_pref
- laws: title, kind (article|bns|ipc|act), number, simple_explanation,
  full_text?, tags, sort_weight
- law_mappings: ipc_law_id, bns_law_id, note (IPC ↔ BNS jodi)
- chats: owner_id, mode (samjhao|madad|summarizer), title
- messages: chat_id, sender (user|ai), body
- criminal_reports: owner_id (guest ke liye null + session token), answers (json),
  analysis (json: prima_facie, sections, next_steps), disclaimer_shown
- saved_items: owner_id, kind (law|answer|report), ref_id, note  [Memory Bank]
- civilian_cases: owner_id, title, court, next_date, notes, reminder_at  [Case Tracker]
- cases: lawyer_id, client_name, title, case_type, court, case_number,
  filing_date, next_hearing_date, opponent, description, priority (normal|urgent),
  status (pending|hearing|closed)
- hearings: case_id, lawyer_id, date, time, court, reminder_timing, notes,
  status (upcoming|today|completed|missed)
- documents: owner_id, case_id?, client_name?, file_name, storage_path,
  mime, size, tags
- case_notes: case_id, lawyer_id, body
- drafts: lawyer_id, kind (notice|affidavit|agreement|manual), title, body, source (ai|manual)
- client_links: lawyer_id, client_user_id, status (invited|active|blocked)
- client_messages: link_id, sender_id, body, file_path?, read_at
- reminders: owner_id, kind (hearing|civilian_case), ref_id, fire_at, sent_at
- ai_usage: user_id/session, day, feature, count  [daily cap ke liye]
- audit_log: actor_id, action, target, created_at  [content kabhi nahi]
