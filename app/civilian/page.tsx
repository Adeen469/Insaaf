"use client";

import { useEffect, useMemo, useState } from "react";
import Shell from "@/components/Shell";
import { LAWS, type Law } from "@/lib/laws";
import { loadData, saveData } from "@/lib/store";

const SECTIONS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "who-is-criminal", label: "Who is Criminal" },
  { id: "law-search", label: "Law Search" },
  { id: "assistant", label: "AI Assistant" },
  { id: "case-tracker", label: "Case Tracker" },
  { id: "memory-bank", label: "Memory Bank" },
];

const QUESTIONS = [
  { q: "Kya hua tha?", options: ["Maar-peet hui", "Chori / paisa gaya", "Dhokha diya gaya", "Dhamki mili"] },
  { q: "Kitne log shamil the?", options: ["Sirf main aur dusra vyakti", "2-3 log", "Bheed / group tha"] },
  { q: "Pehle kisne shuruaat ki?", options: ["Dusre vyakti ne", "Maine", "Dono taraf se hua"] },
  { q: "Koi saboot hai?", options: ["Photo / video hai", "Gawah hain", "Chat / message hai", "Kuch nahi hai"] },
];

export default function Civilian() {
  const [active, setActive] = useState("dashboard");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [ownWords, setOwnWords] = useState("");
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("all");
  const [openLaw, setOpenLaw] = useState<Law | null>(null);
  const [chat, setChat] = useState<{ me: boolean; text: string }[]>([
    { me: false, text: "Assalamu alaikum! Main aapka assistant hu. Apni situation batao, main simple bhasha me samjhaunga. (AI abhi UI mode me hai)" },
  ]);
  const [draft, setDraft] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const [myCases, setMyCases] = useState<{ title: string; court: string; date: string }[]>([]);
  const [caseForm, setCaseForm] = useState({ title: "", court: "", date: "" });

  useEffect(() => {
    const d = loadData();
    setSaved((d.savedItems as string[]) ?? []);
    setMyCases((d.civilianCases as typeof myCases) ?? []);
  }, []);

  const laws = useMemo(
    () =>
      LAWS.filter(
        (l) =>
          (kind === "all" || (kind === "article" && l.article) || (kind === "bns" && l.bns) || (kind === "ipc" && l.ipc)) &&
          (l.title + l.summary).toLowerCase().includes(query.toLowerCase())
      ),
    [query, kind]
  );

  function persist(patch: Partial<ReturnType<typeof loadData>>) {
    saveData({ ...loadData(), ...patch });
  }

  function answer(option: string) {
    const next = [...answers];
    next[step] = ownWords ? `${option} — ${ownWords}` : option;
    setAnswers(next);
    setOwnWords("");
    setStep(step + 1);
  }

  function sendChat() {
    if (!draft.trim()) return;
    setChat([...chat, { me: true, text: draft }, { me: false, text: "Samajh gaya. AI jawab backend judne par yahi aayega — abhi ye sirf UI hai." }]);
    setDraft("");
  }

  return (
    <Shell role="civilian" sections={SECTIONS} active={active} onSelect={(id) => { setActive(id); setOpenLaw(null); }}>
      {active === "dashboard" && (
        <>
          <h2>Dashboard</h2>
          <p className="sub">Kahan se shuru karna hai?</p>
          <div className="cards">
            {[
              { id: "who-is-criminal", icon: "🔍", title: "Who is Criminal", text: "Jo hua, step-by-step batao. AI samjhayege prima facie galti kiski lagti hai." },
              { id: "law-search", icon: "📜", title: "Learn about Constitution", text: "Khud search karke seekho (IPC / BNS / Article) ya AI se samjho." },
              { id: "assistant", icon: "🤖", title: "My Assistant", text: "Apni situation par AI se baat karo, simple bhasha me." },
            ].map((c) => (
              <button key={c.id} className="card" onClick={() => setActive(c.id)}>
                <div className="icon">{c.icon}</div>
                <b>{c.title}</b>
                <span>{c.text}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {active === "who-is-criminal" && (
        <>
          <h2>Who is Criminal</h2>
          <p className="sub">Sawalo ke jawab do, AI analysis karega. Ye legal advice nahi hai.</p>
          {step < QUESTIONS.length ? (
            <div className="panel">
              <div className="progress"><i style={{ width: `${(step / QUESTIONS.length) * 100}%` }} /></div>
              <h3>{QUESTIONS[step].q}</h3>
              {QUESTIONS[step].options.map((o) => (
                <button key={o} className="mcq-option" onClick={() => answer(o)}>{o}</button>
              ))}
              <textarea className="input" placeholder="Ya apne shabdon me likho (optional)" value={ownWords} onChange={(e) => setOwnWords(e.target.value)} />
              {step > 0 && <button className="btn ghost small" style={{ marginTop: 12 }} onClick={() => setStep(step - 1)}>← Peeche</button>}
            </div>
          ) : (
            <div className="panel">
              <h3>AI Analysis</h3>
              <p><b>Aapke jawab:</b></p>
              <ul style={{ paddingLeft: 20, margin: "8px 0 16px" }}>
                {answers.map((a, i) => <li key={i}>{a}</li>)}
              </ul>
              <p>Prima facie analysis, lagne wale sections aur agla step yaha aayega jab AI backend judega. Abhi ye sirf UI hai.</p>
              <div className="toolbar" style={{ marginTop: 18 }}>
                <button className="btn gold" onClick={() => setActive("assistant")}>AI se baat karo</button>
                <button className="btn ghost" onClick={() => { setStep(0); setAnswers([]); }}>Dobara shuru karo</button>
              </div>
            </div>
          )}
        </>
      )}

      {active === "law-search" && !openLaw && (
        <>
          <h2>Learn about Constitution</h2>
          <p className="sub">Khud seekho, ya kisi law par Ask AI dabao.</p>
          <div className="toolbar">
            <input className="input grow" placeholder="Law search karo… (jaise chori, Article 21)" value={query} onChange={(e) => setQuery(e.target.value)} />
            <select className="input" style={{ width: 170 }} value={kind} onChange={(e) => setKind(e.target.value)}>
              <option value="all">Sab</option>
              <option value="article">Articles</option>
              <option value="bns">BNS</option>
              <option value="ipc">IPC</option>
            </select>
          </div>
          <div className="law-list">
            {laws.map((l) => (
              <button key={l.id} className="law-card" onClick={() => setOpenLaw(l)}>
                <b>{l.title}</b>
                <div style={{ marginTop: 8 }}>
                  {l.article && <span className="chip blue">{l.article}</span>}
                  {l.bns && <span className="chip green">{l.bns}</span>}
                  {l.ipc && <span className="chip">{l.ipc}</span>}
                </div>
                <p>{l.summary}</p>
              </button>
            ))}
            {laws.length === 0 && <div className="empty">Koi law nahi mila. Dusra shabd try karo.</div>}
          </div>
        </>
      )}

      {active === "law-search" && openLaw && (
        <>
          <button className="btn ghost small" onClick={() => setOpenLaw(null)}>← Saare laws</button>
          <h2 style={{ marginTop: 16 }}>{openLaw.title}</h2>
          <div style={{ margin: "10px 0 18px" }}>
            {openLaw.article && <span className="chip blue">{openLaw.article}</span>}
            {openLaw.bns && <span className="chip green">{openLaw.bns}</span>}
            {openLaw.ipc && <span className="chip">{openLaw.ipc}</span>}
          </div>
          <div className="panel"><p>{openLaw.explanation}</p></div>
          <div className="toolbar" style={{ marginTop: 18 }}>
            <button className="btn gold" onClick={() => setActive("assistant")}>Ask AI</button>
            <button className="btn ghost" onClick={() => {
              const next = [...new Set([...saved, openLaw.id])];
              setSaved(next); persist({ savedItems: next });
            }}>Memory Bank me save karo</button>
          </div>
        </>
      )}

      {active === "assistant" && (
        <>
          <h2>My Assistant</h2>
          <p className="sub">Apni situation batao, simple bhasha me jawab milega.</p>
          <div className="chat">
            <div className="chat-log">
              {chat.map((m, i) => <div key={i} className={`bubble${m.me ? " me" : ""}`}>{m.text}</div>)}
            </div>
            <div className="chat-bar">
              <input className="input" placeholder="Apna sawal likho…" value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendChat()} />
              <button className="btn gold" onClick={sendChat}>Bhejo</button>
            </div>
          </div>
        </>
      )}

      {active === "case-tracker" && (
        <>
          <h2>Case Tracker</h2>
          <p className="sub">Apna case aur agli date yaha note rakho — data sirf is device par.</p>
          <div className="panel" style={{ marginBottom: 18 }}>
            <div className="form-grid">
              <label>Case ka naam<input className="input" value={caseForm.title} onChange={(e) => setCaseForm({ ...caseForm, title: e.target.value })} /></label>
              <label>Court<input className="input" value={caseForm.court} onChange={(e) => setCaseForm({ ...caseForm, court: e.target.value })} /></label>
              <label>Agli date<input className="input" type="date" value={caseForm.date} onChange={(e) => setCaseForm({ ...caseForm, date: e.target.value })} /></label>
              <div style={{ alignSelf: "end" }}>
                <button className="btn" onClick={() => {
                  if (!caseForm.title.trim()) return;
                  const next = [...myCases, caseForm];
                  setMyCases(next); persist({ civilianCases: next });
                  setCaseForm({ title: "", court: "", date: "" });
                }}>Add karo</button>
              </div>
            </div>
          </div>
          {myCases.length === 0 ? <div className="empty">Abhi koi case track nahi ho raha.</div> : (
            <div className="law-list">
              {myCases.map((c, i) => (
                <div key={i} className="law-card"><b>{c.title}</b><p>{c.court} · Agli date: {c.date || "—"}</p></div>
              ))}
            </div>
          )}
        </>
      )}

      {active === "memory-bank" && (
        <>
          <h2>Memory Bank</h2>
          <p className="sub">Save kiye hue laws aur jawab, ek jagah.</p>
          {saved.length === 0 ? <div className="empty">Abhi kuch save nahi hai. Law Search se koi law save karo.</div> : (
            <div className="law-list">
              {LAWS.filter((l) => saved.includes(l.id)).map((l) => (
                <button key={l.id} className="law-card" onClick={() => { setActive("law-search"); setOpenLaw(l); }}>
                  <b>{l.title}</b><p>{l.summary}</p>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </Shell>
  );
}
