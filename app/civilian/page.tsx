"use client";

import { useEffect, useMemo, useState } from "react";
import Shell from "@/components/Shell";
import { useLanguage } from "@/components/Language";
import Icon from "@/components/icons";
import { LAWS, type Law } from "@/lib/laws";
import { loadData, saveData } from "@/lib/store";
import { callAi } from "@/lib/client-api";
import Pager, { pageSlice } from "@/components/Pager";
import Call from "@/components/Call";
import Chat from "@/components/Chat";
import { DailyRightCard, RulesFeed, NoticeGenerator, Emergency, DocExplain, SchemeChecker, Community } from "@/components/Features";

const SECTIONS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "who-is-criminal", label: "Who is Criminal" },
  { id: "law-search", label: "Law Search" },
  { id: "assistant", label: "AI Assistant" },
  { id: "case-tracker", label: "Case Tracker" },
  { id: "memory-bank", label: "Memory Bank" },
  { id: "rules", label: "Naye Rules" },
  { id: "notice", label: "Notice Banao" },
  { id: "emergency", label: "Emergency" },
  { id: "doc-explain", label: "Document Samjhao" },
  { id: "schemes", label: "Scheme Checker" },
  { id: "community", label: "Sawal-Jawab" },
  { id: "call", label: "Lawyer se Call" },
  { id: "messages", label: "Messages" },
];


export default function Civilian() {
  const { t, language } = useLanguage();
  const QUESTIONS = [
    { q: t("q1"), options: [t("q1a"), t("q1b"), t("q1c"), t("q1d")] },
    { q: t("q2"), options: [t("q2a"), t("q2b"), t("q2c")] },
    { q: t("q3"), options: [t("q3a"), t("q3b"), t("q3c")] },
    { q: t("q4"), options: [t("q4a"), t("q4b"), t("q4c"), t("q4d")] },
  ];
  const [active, setActive] = useState("dashboard");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [ownWords, setOwnWords] = useState("");
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("all");
  const [openLaw, setOpenLaw] = useState<Law | null>(null);
  const [chat, setChat] = useState<{ me: boolean; text: string }[]>([
    { me: false, text: "" },
  ]);
  const [draft, setDraft] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const [myCases, setMyCases] = useState<{ title: string; court: string; date: string }[]>([]);
  const [lawPage, setLawPage] = useState(1);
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

  const [analysis, setAnalysis] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (step < QUESTIONS.length || analysis) return;
    setBusy(true);
    callAi("who-is-criminal", answers.join("\n"), language).then((a) => {
      setAnalysis(a ?? t("analysis_placeholder"));
      setBusy(false);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  async function sendChat() {
    if (!draft.trim() || busy) return;
    const q = draft;
    setDraft("");
    setBusy(true);
    setChat((c) => [...c, { me: true, text: q }]);
    const a = await callAi("assistant", q, language);
    setChat((c) => [...c, { me: false, text: a ?? t("assistant_reply") }]);
    setBusy(false);
  }

  return (
    <Shell role="civilian" sections={SECTIONS} active={active} onSelect={(id) => { setActive(id); setOpenLaw(null); }}>
      {active === "dashboard" && (
        <>
          <div className="page-head">
            <div>
              <p className="eyebrow-sm">{t("civilian")}</p>
              <h2>{t("sec_dashboard")}</h2>
            </div>
            <div className="head-pills">
              <span className="head-pill">{language.toUpperCase()}</span>
            </div>
          </div>
          <p className="sub">{t("dash_sub")}</p>
          <div className="search-bar">
            <span className="search-ic"><Icon name="search" size={17} /></span>
            <input className="input" placeholder={t("law_search_ph")} value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && setActive("law-search")} />
          </div>
          <div className="chip-row">
            {[["all", t("all")], ["article", t("articles")], ["bns", "BNS"], ["ipc", "IPC"]].map(([k, label]) => (
              <button key={k} className={`tab${kind === k ? " active" : ""}`}
                onClick={() => { setKind(k); setActive("law-search"); }}>{label}</button>
            ))}
          </div>
          <div className="cards featured">
            {[
              { id: "who-is-criminal", icon: "search", title: t("sec_who-is-criminal"), text: t("card_who_text") },
              { id: "law-search", icon: "book", title: t("card_learn_title"), text: t("card_learn_text") },
              { id: "assistant", icon: "message", title: t("card_assistant_title"), text: t("card_assistant_text") },
            ].map((c) => (
              <button key={c.id} className="card" onClick={() => setActive(c.id)}>
                <div className="icon"><Icon name={c.icon} size={26} /></div>
                <b>{c.title}</b>
                <span>{c.text}</span>
                <span className="card-arrow"><Icon name="arrow" size={18} /></span>
              </button>
            ))}
          </div>
          <div style={{ marginTop: 16 }}><DailyRightCard /></div>
        </>
      )}

      {active === "who-is-criminal" && (
        <>
          <h2>{t("sec_who-is-criminal")}</h2>
          <p className="sub">{t("who_sub")}</p>
          {step < QUESTIONS.length ? (
            <div className="panel">
              <div className="progress"><i style={{ width: `${(step / QUESTIONS.length) * 100}%` }} /></div>
              <h3>{QUESTIONS[step].q}</h3>
              {QUESTIONS[step].options.map((o) => (
                <button key={o} className="mcq-option" onClick={() => answer(o)}>{o}</button>
              ))}
              <textarea className="input" placeholder={t("own_words")} value={ownWords} onChange={(e) => setOwnWords(e.target.value)} />
              {step > 0 && <button className="btn ghost small" style={{ marginTop: 12 }} onClick={() => setStep(step - 1)}>{t("back")}</button>}
            </div>
          ) : (
            <div className="panel">
              <h3>{t("ai_analysis")}</h3>
              <p><b>{t("your_answers")}</b></p>
              <ul style={{ paddingLeft: 20, margin: "8px 0 16px" }}>
                {answers.map((a, i) => <li key={i}>{a}</li>)}
              </ul>
              <p style={{ whiteSpace: "pre-wrap" }}>{busy && !analysis ? "…" : analysis}</p>
              <div className="toolbar" style={{ marginTop: 18 }}>
                <button className="btn gold" onClick={() => setActive("assistant")}>{t("talk_ai")}</button>
                <button className="btn ghost" onClick={() => { setStep(0); setAnswers([]); setAnalysis(""); }}>{t("restart")}</button>
              </div>
            </div>
          )}
        </>
      )}

      {active === "law-search" && !openLaw && (
        <>
          <h2>{t("sec_law-search")}</h2>
          <p className="sub">{t("learn_sub")}</p>
          <div className="toolbar">
            <input className="input grow" placeholder={t("law_search_ph")} value={query} onChange={(e) => { setQuery(e.target.value); setLawPage(1); }} />
            <select className="input" style={{ width: 170 }} value={kind} onChange={(e) => { setKind(e.target.value); setLawPage(1); }}>
              <option value="all">{t("all")}</option>
              <option value="article">{t("articles")}</option>
              <option value="bns">BNS</option>
              <option value="ipc">IPC</option>
            </select>
          </div>
          <div className="law-list">
            {pageSlice(laws, lawPage, 3).map((l) => (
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
            {laws.length === 0 && <div className="empty">{t("no_law")}</div>}
          </div>
          <Pager page={lawPage} totalPages={Math.ceil(laws.length / 3)} onPage={setLawPage} />
        </>
      )}

      {active === "law-search" && openLaw && (
        <>
          <button className="btn ghost small" onClick={() => setOpenLaw(null)}>{t("all_laws")}</button>
          <h2 style={{ marginTop: 16 }}>{openLaw.title}</h2>
          <div style={{ margin: "10px 0 18px" }}>
            {openLaw.article && <span className="chip blue">{openLaw.article}</span>}
            {openLaw.bns && <span className="chip green">{openLaw.bns}</span>}
            {openLaw.ipc && <span className="chip">{openLaw.ipc}</span>}
          </div>
          <div className="panel"><p>{openLaw.explanation}</p></div>
          <div className="toolbar" style={{ marginTop: 18 }}>
            <button className="btn gold" onClick={() => setActive("assistant")}>{t("ask_ai")}</button>
            <button className="btn ghost" onClick={() => {
              const next = [...new Set([...saved, openLaw.id])];
              setSaved(next); persist({ savedItems: next });
            }}>{t("save_memory")}</button>
          </div>
        </>
      )}

      {active === "assistant" && (
        <>
          <h2>{t("sec_assistant")}</h2>
          <p className="sub">{t("assistant_sub")}</p>
          <div className="chat">
            <div className="chat-log">
              {chat.map((m, i) => <div key={i} className={`bubble${m.me ? " me" : ""}`} style={{ whiteSpace: "pre-wrap" }}>{m.text || t("assistant_greeting")}</div>)}
            </div>
            <div className="chat-bar">
              <input className="input" placeholder={t("question_ph")} value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendChat()} />
              <button className="btn gold" onClick={sendChat}>{t("send")}</button>
            </div>
          </div>
        </>
      )}

      {active === "case-tracker" && (
        <>
          <h2>{t("sec_case-tracker")}</h2>
          <p className="sub">{t("tracker_sub")}</p>
          <div className="panel" style={{ marginBottom: 18 }}>
            <div className="form-grid">
              <label>{t("case_name")}<input className="input" value={caseForm.title} onChange={(e) => setCaseForm({ ...caseForm, title: e.target.value })} /></label>
              <label>{t("court")}<input className="input" value={caseForm.court} onChange={(e) => setCaseForm({ ...caseForm, court: e.target.value })} /></label>
              <label>{t("next_date")}<input className="input" type="date" value={caseForm.date} onChange={(e) => setCaseForm({ ...caseForm, date: e.target.value })} /></label>
              <div style={{ alignSelf: "end" }}>
                <button className="btn" onClick={() => {
                  if (!caseForm.title.trim()) return;
                  const next = [...myCases, caseForm];
                  setMyCases(next); persist({ civilianCases: next });
                  setCaseForm({ title: "", court: "", date: "" });
                }}>{t("add")}</button>
              </div>
            </div>
          </div>
          {myCases.length === 0 ? <div className="empty">{t("no_case_track")}</div> : (
            <div className="law-list">
              {myCases.map((c, i) => (
                <div key={i} className="law-card"><b>{c.title}</b><p>{c.court} · {t("next_date")}: {c.date || "—"}</p></div>
              ))}
            </div>
          )}
        </>
      )}

      {active === "memory-bank" && (
        <>
          <h2>{t("sec_memory-bank")}</h2>
          <p className="sub">{t("memory_sub")}</p>
          {saved.length === 0 ? <div className="empty">{t("memory_empty")}</div> : (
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
      {active === "rules" && <RulesFeed who="civilian" />}
      {active === "notice" && <NoticeGenerator language={language} />}
      {active === "emergency" && <Emergency />}
      {active === "doc-explain" && <DocExplain language={language} />}
      {active === "schemes" && <SchemeChecker />}
      {active === "community" && <Community language={language} />}
      {active === "call" && <Call />}
      {active === "messages" && <Chat />}
    </Shell>
  );
}
