"use client";

import { useEffect, useState } from "react";
import { loadData, saveData } from "@/lib/store";
import { RULE_UPDATES, dailyRight } from "@/lib/rules-feed";
import { callAi } from "@/lib/client-api";
import Pager, { pageSlice } from "@/components/Pager";

// ---------- Roz ka haq + naye rules (dono users) ----------
export function DailyRightCard() {
  const r = dailyRight();
  const share = `https://wa.me/?text=${encodeURIComponent(`Aaj ka haq: ${r.title}\n${r.text}\n(${r.ref}) — Insaaf`)}`;
  return (
    <div className="panel daily-right">
      <p className="eyebrow-sm">Roz ka ek haq</p>
      <h3>{r.title}</h3>
      <p>{r.text}</p>
      <p className="sub">{r.ref}</p>
      <a className="btn ghost small" href={share} target="_blank" rel="noreferrer">WhatsApp par share karo</a>
    </div>
  );
}

export function RulesFeed({ who }: { who: "civilian" | "lawyer" }) {
  const [page, setPage] = useState(1);
  const items = RULE_UPDATES.filter((r) => r.who === "both" || r.who === who)
    .sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <h2>Naye Rules &amp; Kanoon</h2>
      <p className="sub">Chote se bade, har naya rule yahan — dono users tak.</p>
      <DailyRightCard />
      <div className="law-list" style={{ marginTop: 16 }}>
        {pageSlice(items, page, 5).map((r) => (
          <div key={r.id} className="law-card">
            <p className="eyebrow-sm">{r.date} · {r.who === "both" ? "Civilian + Lawyer" : r.who}</p>
            <b>{r.title}</b>
            <p>{r.summary}</p>
            <p className="sub">Source: {r.source}</p>
          </div>
        ))}
      </div>
      <Pager page={page} totalPages={Math.ceil(items.length / 5)} onPage={setPage} />
    </>
  );
}

// ---------- Notice / letter generator (civilian) ----------
const NOTICE_TYPES = [
  { id: "landlord", label: "Landlord ko notice (deposit / marammat)" },
  { id: "employer", label: "Employer ko letter (tankhwah / dues)" },
  { id: "bank", label: "Bank ko complaint (galat charge / fraud)" },
  { id: "cheque", label: "Cheque bounce legal notice" },
  { id: "consumer", label: "Company ko consumer complaint" },
];

export function NoticeGenerator({ language }: { language: string }) {
  const [type, setType] = useState("landlord");
  const [details, setDetails] = useState("");
  const [out, setOut] = useState("");
  const [busy, setBusy] = useState(false);
  async function gen() {
    setBusy(true);
    const label = NOTICE_TYPES.find((n) => n.id === type)?.label;
    const r = await callAi("draft", `${label}. Details: ${details}`, language);
    setOut(r ?? `To,\n[Naam]\n\nSubject: ${label}\n\nMahoday,\n${details}\n\nKripya 15 din ke andar is par karyawahi karein, warna kanooni raasta apnaya jayega.\n\nBhavdiya,\n[Aapka naam]\n[Date]`);
    setBusy(false);
  }
  return (
    <>
      <h2>Notice / Letter Banao</h2>
      <p className="sub">2 minute me ready draft — copy karke bhejo.</p>
      <div className="panel">
        <div className="toolbar">
          <select className="input" value={type} onChange={(e) => setType(e.target.value)}>
            {NOTICE_TYPES.map((n) => <option key={n.id} value={n.id}>{n.label}</option>)}
          </select>
        </div>
        <textarea className="input" rows={4} placeholder="Apni baat likho — kya hua, kab hua, kya chahte ho..."
          value={details} onChange={(e) => setDetails(e.target.value)} />
        <button className="btn" style={{ marginTop: 12 }} disabled={busy || !details.trim()} onClick={gen}>
          {busy ? "..." : "Draft banao"}
        </button>
        {out && (
          <>
            <textarea className="input" rows={12} style={{ marginTop: 14 }} value={out} onChange={(e) => setOut(e.target.value)} />
            <button className="btn ghost small" style={{ marginTop: 10 }} onClick={() => navigator.clipboard?.writeText(out)}>Copy karo</button>
          </>
        )}
      </div>
    </>
  );
}

// ---------- Emergency: police ne roka ----------
export function Emergency() {
  const steps = [
    "Shant raho, badtameezi mat karo. Haath dikhai dene do.",
    "Naam aur badge number politely pucho, yaad kar lo.",
    "Rokne ki wajah pucho — ye aapka haq hai.",
    "Girftari ho to wajah, aur parivar ko khabar karne ka haq maango.",
    "24 ghante ke andar magistrate ke samne peshi lazmi hai.",
    "Muft vakil chahiye to DLSA se maango — paise ki wajah se haq nahi rukta.",
    "Cyber fraud ho to 1930 par call karo. Mahila helpline 1091, emergency 112.",
  ];
  return (
    <>
      <h2>Emergency — Police ne roka to?</h2>
      <p className="sub">Step-by-step apne haq. Emergency number: <b>112</b></p>
      <div className="law-list">
        {steps.map((s, i) => (
          <div key={i} className="law-card"><b>Step {i + 1}</b><p>{s}</p></div>
        ))}
      </div>
    </>
  );
}

// ---------- Document samjhao ----------
export function DocExplain({ language }: { language: string }) {
  const [text, setText] = useState("");
  const [out, setOut] = useState("");
  const [busy, setBusy] = useState(false);
  async function run() {
    setBusy(true);
    const r = await callAi("summarizer", `Is document ko simple bhasha me samjhao, risky clauses alag se batao:\n${text}`, language);
    setOut(r ?? "AI abhi configured nahi hai. Document ka text yahan save hai — AI chalu hote hi samjhaya jayega.");
    setBusy(false);
  }
  return (
    <>
      <h2>Document Samjhao</h2>
      <p className="sub">Rent agreement, job offer, loan paper — text paste karo, simple bhasha me samjho. Naam/number hata kar paste karna behtar hai.</p>
      <div className="panel">
        <textarea className="input" rows={8} placeholder="Document ka text yahan paste karo..." value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn" style={{ marginTop: 12 }} disabled={busy || !text.trim()} onClick={run}>{busy ? "..." : "Samjhao"}</button>
        {out && <div className="panel" style={{ marginTop: 14, whiteSpace: "pre-wrap" }}>{out}</div>}
      </div>
    </>
  );
}

// ---------- Sarkari scheme checker ----------
export function SchemeChecker() {
  const [age, setAge] = useState("");
  const [income, setIncome] = useState("");
  const [student, setStudent] = useState(false);
  const [out, setOut] = useState<string[]>([]);
  function check() {
    const a = Number(age), inc = Number(income), list: string[] = [];
    if (student && inc > 0 && inc <= 800000) list.push("Scholarship schemes (NSP / state) — income certificate aur bonafide ready rakho.");
    if (a >= 60) list.push("Vriddha pension (IGNOAPS / state pension) ke liye apply kar sakte hain.");
    if (inc > 0 && inc <= 250000) list.push("Ayushman Bharat (PM-JAY) — muft ilaaj card ki eligibility check karo.");
    if (inc > 0 && inc <= 300000) list.push("PM Awas Yojana — ghar ke liye sahayata ki shartein check karo.");
    if (a >= 18 && a <= 40) list.push("PM Suraksha Bima / Jeevan Jyoti — kam premium me bima.");
    if (!list.length) list.push("Is jankari par koi scheme match nahi hui. Umar/income sahi daal kar dobara dekho, ya najdeeki CSC center par pucho.");
    setOut(list);
  }
  return (
    <>
      <h2>Sarkari Scheme Checker</h2>
      <p className="sub">Umar aur saal ki income daalo — konsi yojna mil sakti hai.</p>
      <div className="panel">
        <div className="toolbar">
          <input className="input" type="number" placeholder="Umar" value={age} onChange={(e) => setAge(e.target.value)} />
          <input className="input" type="number" placeholder="Saal ki income (₹)" value={income} onChange={(e) => setIncome(e.target.value)} />
          <label className="chip"><input type="checkbox" checked={student} onChange={(e) => setStudent(e.target.checked)} /> Student hu</label>
          <button className="btn" onClick={check}>Check karo</button>
        </div>
        <div className="law-list">
          {out.map((o, i) => <div key={i} className="law-card"><p>{o}</p></div>)}
        </div>
        <p className="sub" style={{ marginTop: 12 }}>Ye sirf ishara hai — asal eligibility sarkari portal/CSC par confirm karo.</p>
      </div>
    </>
  );
}

// ---------- Sawal-jawab community (device-local abhi) ----------
export function Community({ language }: { language: string }) {
  const [q, setQ] = useState("");
  const [items, setItems] = useState<{ q: string; a: string }[]>([]);
  const [busy, setBusy] = useState(false);
  useEffect(() => { setItems((loadData().chats as { q: string; a: string }[]) ?? []); }, []);
  async function ask() {
    setBusy(true);
    const r = await callAi("assistant", q, language);
    const next = [{ q, a: r ?? "Jawab ka intezaar hai — lawyer/AI jawab yahan aayega." }, ...items];
    setItems(next);
    saveData({ ...loadData(), chats: next });
    setQ(""); setBusy(false);
  }
  return (
    <>
      <h2>Sawal-Jawab</h2>
      <p className="sub">Naam chhupa kar sawal pucho. Abhi sawal is device par save hote hain; sabke liye khula community server phase me aayega.</p>
      <div className="panel">
        <textarea className="input" rows={3} placeholder="Apna kanooni sawal likho..." value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="btn" style={{ marginTop: 12 }} disabled={busy || !q.trim()} onClick={ask}>{busy ? "..." : "Sawal pucho"}</button>
      </div>
      <div className="law-list" style={{ marginTop: 16 }}>
        {items.map((it, i) => (
          <div key={i} className="law-card"><b>{it.q}</b><p style={{ whiteSpace: "pre-wrap" }}>{it.a}</p></div>
        ))}
      </div>
    </>
  );
}

// ---------- Lawyer: fees tracker ----------
interface Fee { client: string; total: number; paid: number }
export function FeesTracker() {
  const [fees, setFees] = useState<Fee[]>([]);
  const [client, setClient] = useState("");
  const [total, setTotal] = useState("");
  const [paid, setPaid] = useState("");
  useEffect(() => { setFees((loadData().drafts as Fee[]) ?? []); }, []);
  function save(next: Fee[]) { setFees(next); saveData({ ...loadData(), drafts: next }); }
  const due = fees.reduce((s, f) => s + (f.total - f.paid), 0);
  return (
    <>
      <h2>Fees / Udhaar Tracker</h2>
      <p className="sub">Kis client se kitna lena hai — total baki: <b>₹{due.toLocaleString("en-IN")}</b></p>
      <div className="panel">
        <div className="toolbar">
          <input className="input grow" placeholder="Client ka naam" value={client} onChange={(e) => setClient(e.target.value)} />
          <input className="input" type="number" placeholder="Total fees ₹" value={total} onChange={(e) => setTotal(e.target.value)} />
          <input className="input" type="number" placeholder="Mil gaya ₹" value={paid} onChange={(e) => setPaid(e.target.value)} />
          <button className="btn" disabled={!client.trim() || !total} onClick={() => {
            save([...fees, { client: client.trim(), total: Number(total), paid: Number(paid || 0) }]);
            setClient(""); setTotal(""); setPaid("");
          }}>Add karo</button>
        </div>
        <div className="law-list">
          {fees.map((f, i) => (
            <div key={i} className="law-card">
              <b>{f.client}</b>
              <p>Total ₹{f.total.toLocaleString("en-IN")} · Mila ₹{f.paid.toLocaleString("en-IN")} · <b>Baki ₹{(f.total - f.paid).toLocaleString("en-IN")}</b></p>
              <a className="btn ghost small" target="_blank" rel="noreferrer"
                href={`https://wa.me/?text=${encodeURIComponent(`Namaste ${f.client}, aapki fees ka baki ₹${(f.total - f.paid).toLocaleString("en-IN")} hai. Kripya jald bhugtan karein. Dhanyavaad.`)}`}>
                WhatsApp reminder
              </a>{" "}
              <button className="btn ghost small" onClick={() => save(fees.filter((_, x) => x !== i))}>Delete</button>
            </div>
          ))}
          {fees.length === 0 && <div className="empty">Abhi koi entry nahi.</div>}
        </div>
      </div>
    </>
  );
}

// ---------- Lawyer: draft library ----------
const TEMPLATES: Record<string, string> = {
  "Vakalatnama": "VAKALATNAMA\n\nMain, [Client ka naam], [pata], apne case [case no.] me Shri/Smt [Vakil ka naam], Advocate ko apna vakil niyukt karta/karti hu.\n\nHastakshar: ________\nDate: ________",
  "Legal Notice": "LEGAL NOTICE\n\nTo, [Naam, pata]\n\nMere client [naam] ke nirdesh par ye notice bheja jata hai ki [ghatna ka vivaran].\n\nAapko 15 din ke andar [maang] poora karne ko kaha jata hai, warna kanooni karyawahi ki jayegi.\n\nAdvocate [Naam]\nDate: ________",
  "Affidavit": "AFFIDAVIT\n\nMain, [Naam], putra/putri [pita ka naam], umar [ ], nivasi [pata], shapath purvak kehta/kehti hu ki:\n1. [Baat 1]\n2. [Baat 2]\n\nDeponent ke hastakshar: ________\nDate: ________",
  "Bail Application": "BAIL APPLICATION\n\nIn the Court of [Court]\n[Case title / FIR no.]\n\nApplicant ki ore se nivedan hai ki use is mamle me jhootha phasaya gaya hai aur vah janch me sahyog karega. Atah jamanat pradan ki jaye.\n\nAdvocate [Naam]",
};
export function DraftLibrary() {
  const [sel, setSel] = useState("Vakalatnama");
  const [text, setText] = useState(TEMPLATES["Vakalatnama"]);
  return (
    <>
      <h2>Draft Library</h2>
      <p className="sub">Ready template — naam bharo, copy/print karo.</p>
      <div className="chip-row">
        {Object.keys(TEMPLATES).map((k) => (
          <button key={k} className={`tab${sel === k ? " active" : ""}`}
            onClick={() => { setSel(k); setText(TEMPLATES[k]); }}>{k}</button>
        ))}
      </div>
      <div className="panel">
        <textarea className="input" rows={14} value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn ghost small" style={{ marginTop: 10 }} onClick={() => navigator.clipboard?.writeText(text)}>Copy karo</button>{" "}
        <button className="btn ghost small" style={{ marginTop: 10 }} onClick={() => window.print()}>Print karo</button>
      </div>
    </>
  );
}

// ---------- Lawyer: client update share ----------
export function ClientUpdate() {
  const [client, setClient] = useState("");
  const [status, setStatus] = useState("");
  const [next, setNext] = useState("");
  const msg = `Namaste ${client || "[client]"}, aapke case ka update: ${status || "[status]"}. Agli tareekh: ${next || "[date]"}. Koi sawal ho to call karein. — Insaaf`;
  return (
    <>
      <h2>Client Update Bhejo</h2>
      <p className="sub">Client ko bina call ke status — WhatsApp par ek click me.</p>
      <div className="panel">
        <div className="toolbar">
          <input className="input grow" placeholder="Client ka naam" value={client} onChange={(e) => setClient(e.target.value)} />
          <input className="input" type="date" value={next} onChange={(e) => setNext(e.target.value)} />
        </div>
        <textarea className="input" rows={3} placeholder="Case ka status likho — aaj kya hua, aage kya hoga..." value={status} onChange={(e) => setStatus(e.target.value)} />
        <div className="panel" style={{ marginTop: 14 }}>{msg}</div>
        <a className="btn" style={{ marginTop: 12, display: "inline-flex" }} target="_blank" rel="noreferrer"
          href={`https://wa.me/?text=${encodeURIComponent(msg)}`}>WhatsApp par bhejo</a>
      </div>
    </>
  );
}

// ---------- Lawyer: ek-click vakalatnama + case file ----------
export function VakalatnamaFile() {
  const [f, setF] = useState({ client: "", address: "", lawyer: "", court: "", caseNo: "", opponent: "", matter: "" });
  const [out, setOut] = useState("");
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  function gen() {
    const today = new Date().toLocaleDateString("en-IN");
    setOut(
`CASE FILE
Court: ${f.court}
Case No.: ${f.caseNo}
${f.client}  vs  ${f.opponent}
Matter: ${f.matter}
Date: ${today}

----------------------------------------

VAKALATNAMA

In the Court of ${f.court}
Case No. ${f.caseNo}
${f.client}  ... Applicant/Petitioner
versus
${f.opponent}  ... Respondent

Main, ${f.client}, nivasi ${f.address}, uprokt mamle me Shri/Smt ${f.lawyer}, Advocate ko apna vakil niyukt karta/karti hu aur unhe meri ore se pesh hone, arzi dene, dastavej jama karne aur mamle ki pairvi karne ka adhikar deta/deti hu.

Client ke hastakshar: ________
Vakil ke hastakshar: ________
Date: ${today}

----------------------------------------

CASE NOTES
Matter: ${f.matter}
Agli tareekh: ________
Dastavej checklist: [ ] ID proof  [ ] Case papers  [ ] Vakalatnama signed`);
  }
  return (
    <>
      <h2>Vakalatnama + Case File</h2>
      <p className="sub">Detail bharo — ek click me poori case file ready, print ke saath.</p>
      <div className="panel">
        <div className="toolbar">
          <input className="input grow" placeholder="Client ka naam" value={f.client} onChange={set("client")} />
          <input className="input grow" placeholder="Client ka pata" value={f.address} onChange={set("address")} />
        </div>
        <div className="toolbar">
          <input className="input grow" placeholder="Vakil ka naam" value={f.lawyer} onChange={set("lawyer")} />
          <input className="input grow" placeholder="Court" value={f.court} onChange={set("court")} />
        </div>
        <div className="toolbar">
          <input className="input" placeholder="Case no." value={f.caseNo} onChange={set("caseNo")} />
          <input className="input grow" placeholder="Dusri party (opponent)" value={f.opponent} onChange={set("opponent")} />
          <input className="input grow" placeholder="Mamla kya hai" value={f.matter} onChange={set("matter")} />
        </div>
        <button className="btn" disabled={!f.client.trim() || !f.lawyer.trim()} onClick={gen}>Case file banao</button>
        {out && (
          <>
            <textarea className="input" rows={22} style={{ marginTop: 14 }} value={out} onChange={(e) => setOut(e.target.value)} />
            <button className="btn ghost small" style={{ marginTop: 10 }} onClick={() => navigator.clipboard?.writeText(out)}>Copy karo</button>{" "}
            <button className="btn ghost small" style={{ marginTop: 10 }} onClick={() => window.print()}>Print karo</button>
          </>
        )}
      </div>
    </>
  );
}

// ---------- Section mapping IPC <-> BNS ----------
const SECTION_MAP: { ipc: string; bns: string; name: string }[] = [
  { ipc: "302", bns: "103", name: "Murder / Hatya" },
  { ipc: "304", bns: "105", name: "Culpable homicide" },
  { ipc: "307", bns: "109", name: "Attempt to murder" },
  { ipc: "323", bns: "115(2)", name: "Hurt / Chot" },
  { ipc: "325", bns: "117(2)", name: "Grievous hurt" },
  { ipc: "354", bns: "74", name: "Mahila par hamla (modesty)" },
  { ipc: "375/376", bns: "63/64", name: "Rape" },
  { ipc: "378/379", bns: "303", name: "Theft / Chori" },
  { ipc: "392", bns: "309", name: "Robbery / Loot" },
  { ipc: "395", bns: "310", name: "Dacoity / Dakaiti" },
  { ipc: "406", bns: "316", name: "Criminal breach of trust" },
  { ipc: "420", bns: "318", name: "Cheating / Dhokhadhadi" },
  { ipc: "441/447", bns: "329", name: "Criminal trespass" },
  { ipc: "463/465", bns: "336", name: "Forgery / Jaalsazi" },
  { ipc: "498A", bns: "85", name: "Pati/rishtedaron ki kroorta" },
  { ipc: "499/500", bns: "356", name: "Defamation / Manhani" },
  { ipc: "506", bns: "351", name: "Criminal intimidation / Dhamki" },
  { ipc: "509", bns: "79", name: "Mahila ka apmaan (shabd/harkat)" },
  { ipc: "34", bns: "3(5)", name: "Common intention" },
  { ipc: "120B", bns: "61", name: "Criminal conspiracy" },
  { ipc: "124A", bns: "152", name: "Sedition -> Desh ke khilaf kaam" },
  { ipc: "153A", bns: "196", name: "Samudayon me dushmani" },
  { ipc: "279", bns: "281", name: "Rash driving" },
  { ipc: "304A", bns: "106", name: "Negligence se maut" },
  { ipc: "363", bns: "137", name: "Kidnapping / Apharan" },
  { ipc: "366", bns: "87", name: "Mahila ka apharan" },
];
export function SectionMapping() {
  const [q, setQ] = useState("");
  const rows = SECTION_MAP.filter((r) =>
    !q || r.ipc.includes(q) || r.bns.includes(q) || r.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <h2>Section Mapping — IPC ⇄ BNS</h2>
      <p className="sub">Purana IPC number daalo, naya BNS milega — aur ulta bhi. Aam sections ki list hai, asal case me bare text se confirm karo.</p>
      <div className="search-bar">
        <input className="input" placeholder="Section ya naam likho — jaise 420, 318, chori..." value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>IPC (purana)</th><th>BNS (naya)</th><th>Aparadh</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.ipc}><td><b>{r.ipc}</b></td><td><b>{r.bns}</b></td><td>{r.name}</td></tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={3}>Is list me nahi mila — bare text check karo.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
