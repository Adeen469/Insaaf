"use client";

import { useEffect, useMemo, useState } from "react";
import Shell from "@/components/Shell";
import { useLanguage } from "@/components/Language";
import { loadData, saveData } from "@/lib/store";
import { callAi } from "@/lib/client-api";
import Pager, { pageSlice } from "@/components/Pager";
import Call from "@/components/Call";
import Chat from "@/components/Chat";
import { RulesFeed, FeesTracker, DraftLibrary, ClientUpdate, Community, VakalatnamaFile, SectionMapping } from "@/components/Features";

const SECTIONS = [
  { id: "cases", label: "Case Management" },
  { id: "hearings", label: "Hearing & Reminders" },
  { id: "vault", label: "Document Vault" },
  { id: "summarizer", label: "AI Case Summarizer" },
  { id: "recommender", label: "Smart Section Recommender" },
  { id: "drafts", label: "Draft Generator" },
  { id: "analytics", label: "Analytics" },
  { id: "rules", label: "Naye Rules" },
  { id: "fees", label: "Fees Tracker" },
  { id: "library", label: "Draft Library" },
  { id: "client-update", label: "Client Update" },
  { id: "community", label: "Sawal-Jawab" },
  { id: "call", label: "Client se Call" },
  { id: "messages", label: "Messages" },
  { id: "vakalatnama", label: "Vakalatnama + File" },
  { id: "mapping", label: "Section Mapping" },
];

interface CaseItem {
  id: string; client: string; title: string; court: string;
  nextHearing: string; status: "Pending" | "Hearing" | "Closed" | "Urgent";
}

const SAMPLE: CaseItem[] = [
  { id: "INS-001", client: "Sample Client", title: "Property dispute (sample)", court: "District Court", nextHearing: "2027-01-12", status: "Hearing" },
  { id: "INS-002", client: "Sample Client 2", title: "Cheque bounce (sample)", court: "MM Court", nextHearing: "2027-01-15", status: "Pending" },
];

const badge = (s: CaseItem["status"]) =>
  s === "Pending" ? "yellow" : s === "Hearing" ? "blue" : s === "Closed" ? "green" : "red";

export default function Lawyer() {
  const { t, language } = useLanguage();
  const [active, setActive] = useState("cases");
  const [cases, setCases] = useState<CaseItem[]>(SAMPLE);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ client: "", title: "", type: "", court: "", number: "", filing: "", hearing: "", opponent: "", desc: "", priority: "Normal" });
  const [view, setView] = useState<CaseItem | null>(null);
  const [tab, setTab] = useState("Overview");
  const [hearingView, setHearingView] = useState("List");
  const [docs, setDocs] = useState<{ name: string; tag: string; date: string }[]>([]);
  const [summaryIn, setSummaryIn] = useState("");
  const [summaryOut, setSummaryOut] = useState("");
  const [scenario, setScenario] = useState("");
  const [recOut, setRecOut] = useState("");
  const [busy, setBusy] = useState(false);
  const [casePage, setCasePage] = useState(1);
  const [docPage, setDocPage] = useState(1);
  const [draftTab, setDraftTab] = useState("AI Draft");
  const [draftText, setDraftText] = useState("");

  useEffect(() => {
    const saved = loadData().cases as CaseItem[];
    if (saved?.length) setCases(saved);
  }, []);

  const filtered = useMemo(
    () => cases.filter((c) =>
      (statusFilter === "All" || c.status === statusFilter) &&
      (c.client + c.title + c.court).toLowerCase().includes(query.toLowerCase())),
    [cases, query, statusFilter]
  );

  function addCase() {
    if (!form.client.trim() || !form.title.trim()) return;
    const next: CaseItem[] = [...cases, {
      id: `INS-${String(cases.length + 1).padStart(3, "0")}`,
      client: form.client, title: form.title, court: form.court || "—",
      nextHearing: form.hearing || "—",
      status: form.priority === "Urgent" ? "Urgent" : "Pending",
    }];
    setCases(next);
    saveData({ ...loadData(), cases: next });
    setShowAdd(false);
  }

  return (
    <Shell role="lawyer" sections={SECTIONS} active={active} onSelect={setActive}>
      {active === "cases" && !view && (
        <>
          <div className="toolbar">
            <div className="grow"><h2>{t("sec_cases")}</h2><p className="sub" style={{ margin: 0 }}>{t("alerts")}</p></div>
            <button className="btn gold" onClick={() => setShowAdd(true)}>{t("add_new_case")}</button>
          </div>
          <div className="stat-grid">
            <div className="stat"><b>{cases.length}</b><span>{t("total_cases")}</span></div>
            <div className="stat"><b>{cases.filter((c) => c.status !== "Closed").length}</b><span>{t("active_cases")}</span></div>
            <div className="stat"><b>{cases.filter((c) => c.status === "Hearing").length}</b><span>{t("upcoming_hearings")}</span></div>
            <div className="stat"><b>{cases.filter((c) => c.status === "Closed").length}</b><span>{t("closed_cases")}</span></div>
          </div>
          <div className="toolbar">
            <input className="input grow" placeholder={t("search_case_ph")} value={query} onChange={(e) => setQuery(e.target.value)} />
            <select className="input" style={{ width: 170 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              {["All", "Pending", "Hearing", "Closed", "Urgent"].map((s) => <option key={s} value={s}>{t("status_" + s.toLowerCase())}</option>)}
            </select>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>{t("th_case_id")}</th><th>{t("th_client")}</th><th>{t("th_title")}</th><th>{t("th_court")}</th><th>{t("th_next_hearing")}</th><th>{t("th_status")}</th><th>{t("th_actions")}</th></tr></thead>
              <tbody>
                {pageSlice(filtered, casePage, 5).map((c) => (
                  <tr key={c.id}>
                    <td>{c.id}</td><td>{c.client}</td><td>{c.title}</td><td>{c.court}</td><td>{c.nextHearing}</td>
                    <td><span className={`chip ${badge(c.status)}`}>{t("status_" + c.status.toLowerCase())}</span></td>
                    <td>
                      <button className="btn ghost small" onClick={() => setView(c)}>{t("view")}</button>{" "}
                      <button className="btn ghost small" onClick={() => setActive("vault")}>{t("documents")}</button>{" "}
                      <button className="btn ghost small" onClick={() => {
                        const next = cases.filter((x) => x.id !== c.id);
                        setCases(next); saveData({ ...loadData(), cases: next });
                      }}>{t("delete")}</button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && <tr><td colSpan={7}>{t("no_case_found")}</td></tr>}
              </tbody>
            </table>
          </div>
          <Pager page={casePage} totalPages={Math.ceil(filtered.length / 5)} onPage={setCasePage} />
        </>
      )}

      {active === "cases" && view && (
        <>
          <button className="btn ghost small" onClick={() => setView(null)}>{t("all_cases")}</button>
          <h2 style={{ marginTop: 16 }}>{view.title}</h2>
          <p className="sub">{view.id} · {view.client} · {view.court}</p>
          <div className="tabs">
            {["Overview", "Hearings", "Documents", "Notes"].map((x) => (
              <button key={x} className={`tab${tab === x ? " active" : ""}`} onClick={() => setTab(x)}>{t("tab_" + x.toLowerCase())}</button>
            ))}
          </div>
          <div className="panel">
            {tab === "Overview" && <p>{t("status_label")}: <span className={`chip ${badge(view.status)}`}>{t("status_" + view.status.toLowerCase())}</span><br />{t("next_hearing_label")}: {view.nextHearing}<br />{t("court_label")}: {view.court}</p>}
            {tab === "Hearings" && <p>{t("case_hearings_text")} {view.nextHearing}</p>}
            {tab === "Documents" && <p>{t("case_docs_text")}</p>}
            {tab === "Notes" && <textarea className="input" placeholder={t("notes_ph")} />}
          </div>
        </>
      )}

      {active === "hearings" && (
        <>
          <div className="toolbar">
            <div className="grow"><h2>{t("sec_hearings")}</h2><p className="sub" style={{ margin: 0 }}>{t("today")}: {new Date().toLocaleDateString("en-IN")} · 🔔 {cases.filter((c) => c.status === "Hearing").length} {t("reminders")}</p></div>
            <button className="btn gold">{t("add_hearing")}</button>
            <button className="btn ghost" onClick={() => {
              if ("Notification" in window) Notification.requestPermission().then((perm) => {
                if (perm === "granted") new Notification("Insaaf", { body: `Kal ki hearings: ${cases.filter((c) => c.nextHearing === new Date(Date.now() + 86400000).toISOString().slice(0, 10)).length}` });
              });
            }}>Reminder notification on karo</button>
          </div>
          <div className="panel" style={{ marginBottom: 16 }}>
            <p className="eyebrow-sm">Hearing Diary — aane wali tareekhein</p>
            {cases.filter((c) => c.status !== "Closed").sort((a, b) => a.nextHearing.localeCompare(b.nextHearing)).map((c) => (
              <p key={c.id} style={{ padding: "7px 0", borderBottom: "1px solid var(--border)" }}>
                <b>{c.nextHearing}</b> · {c.title} ({c.client}) · {c.court}{" "}
                <a className="btn ghost small" target="_blank" rel="noreferrer"
                  href={`https://wa.me/?text=${encodeURIComponent(`Namaste ${c.client}, aapke case (${c.title}) ki agli tareekh ${c.nextHearing} hai, ${c.court}. Samay par pahunchein.`)}`}>
                  Client ko WhatsApp reminder
                </a>
              </p>
            ))}
          </div>
          <div className="stat-grid">
            <div className="stat"><b>{cases.find((c) => c.status === "Hearing")?.nextHearing ?? "—"}</b><span>{t("next_hearing_stat")}</span></div>
            <div className="stat"><b>{cases.filter((c) => c.status === "Hearing").length}</b><span>{t("this_week")}</span></div>
            <div className="stat"><b>0</b><span>{t("missed")}</span></div>
          </div>
          <div className="tabs">
            {["List", "Calendar"].map((v) => (
              <button key={v} className={`tab${hearingView === v ? " active" : ""}`} onClick={() => setHearingView(v)}>{t(v.toLowerCase() + "_view")}</button>
            ))}
          </div>
          {hearingView === "List" ? (
            <div className="table-wrap"><table>
              <thead><tr><th>{t("th_case")}</th><th>{t("th_client")}</th><th>{t("th_court")}</th><th>{t("th_date")}</th><th>{t("th_status")}</th><th>{t("th_actions")}</th></tr></thead>
              <tbody>{cases.map((c) => (
                <tr key={c.id}><td>{c.title}</td><td>{c.client}</td><td>{c.court}</td><td>{c.nextHearing}</td>
                <td><span className={`chip ${badge(c.status)}`}>{t("status_" + c.status.toLowerCase())}</span></td>
                <td><button className="btn ghost small">{t("mark_completed")}</button></td></tr>
              ))}</tbody>
            </table></div>
          ) : (
            <div className="empty">{t("calendar_empty")}</div>
          )}
          <p className="disclaimer">{t("reminder_note")}</p>
        </>
      )}

      {active === "vault" && (
        <>
          <div className="toolbar">
            <div className="grow"><h2>{t("sec_vault")}</h2><p className="sub" style={{ margin: 0 }}>{t("vault_sub")}</p></div>
            <label className="btn gold" style={{ cursor: "pointer" }}>
              {t("upload")}
              <input type="file" hidden accept=".pdf,.jpg,.jpeg,.png,.docx" onChange={(e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                // Upload attack prevention: sirf allowlist type, double extension (selfie.jpg.php) reject, size limit.
                const okType = ["application/pdf", "image/jpeg", "image/png",
                  "application/vnd.openxmlformats-officedocument.wordprocessingml.document"].includes(f.type);
                const okName = /\.(pdf|jpe?g|png|docx)$/i.test(f.name) && !/\.(php|exe|sh|js|html?|svg)\./i.test(f.name);
                if (!okType || !okName || f.size > 10 * 1024 * 1024) { alert("Sirf PDF/JPG/PNG/DOCX, max 10 MB."); return; }
                setDocs([...docs, { name: f.name, tag: t("untagged"), date: new Date().toLocaleDateString("en-IN") }]);
              }} />
            </label>
          </div>
          <div className="toolbar"><input className="input grow" placeholder={t("doc_search_ph")} /></div>
          {docs.length === 0 ? <div className="empty">{t("no_docs")}</div> : (
            <>
            <div className="law-list">{pageSlice(docs, docPage, 5).map((d, i) => (
              <div key={i} className="law-card"><b>{d.name}</b><p><span className="chip">{d.tag}</span> {d.date}</p></div>
            ))}</div>
            <Pager page={docPage} totalPages={Math.ceil(docs.length / 5)} onPage={setDocPage} />
            </>
          )}
        </>
      )}

      {active === "summarizer" && (
        <>
          <h2>{t("sec_summarizer")}</h2>
          <p className="sub">{t("summarizer_sub")}</p>
          <textarea className="input" placeholder={t("summary_ph")} value={summaryIn} onChange={(e) => setSummaryIn(e.target.value)} style={{ minHeight: 170 }} />
          <div className="toolbar" style={{ marginTop: 14 }}>
            <select className="input" style={{ width: 190 }}><option>{t("model_default")}</option><option>{t("model_fast")}</option></select>
            <button className="btn gold" disabled={busy} onClick={async () => {
              if (!summaryIn.trim()) return;
              setBusy(true);
              const a = await callAi("summarizer", summaryIn, language);
              setSummaryOut(a ?? t("key_facts_placeholder"));
              setBusy(false);
            }}>{busy ? "…" : t("summarize")}</button>
          </div>
          {summaryOut && (
            <div className="panel">
              <h3>{t("summary")}</h3>
<p style={{ whiteSpace: "pre-wrap" }}>{summaryOut}</p>
              <div className="toolbar" style={{ marginTop: 14 }}>
                <button className="btn ghost small">{t("copy")}</button>
                <button className="btn ghost small">{t("download")}</button>
                <button className="btn ghost small">{t("speak")}</button>
              </div>
            </div>
          )}
        </>
      )}

      {active === "recommender" && (
        <>
          <h2>{t("sec_recommender")}</h2>
          <p className="sub">{t("recommender_sub")}</p>
          <textarea className="input" placeholder={t("scenario_ph")} value={scenario} onChange={(e) => setScenario(e.target.value)} />
          <div className="toolbar" style={{ marginTop: 14 }}>
            <button className="btn gold" disabled={busy} onClick={async () => {
              if (!scenario.trim()) return;
              setBusy(true);
              const a = await callAi("recommender", scenario, language);
              setRecOut(a ?? t("cheating_reason"));
              setBusy(false);
            }}>{busy ? "…" : t("suggest_sections")}</button>
          </div>
          {recOut && (
            <div className="panel"><p style={{ whiteSpace: "pre-wrap" }}>{recOut}</p></div>
          )}
        </>
      )}

      {active === "drafts" && (
        <>
          <h2>{t("sec_drafts")}</h2>
          <p className="sub">{t("drafts_sub")}</p>
          <div className="tabs">
            {["AI Draft", "Manual Draft"].map((x) => (
              <button key={x} className={`tab${draftTab === x ? " active" : ""}`} onClick={() => setDraftTab(x)}>{t(x === "AI Draft" ? "ai_draft" : "manual_draft")}</button>
            ))}
          </div>
          {draftTab === "AI Draft" && (
            <div className="toolbar">
              <select className="input" style={{ width: 200 }}><option>{t("legal_notice")}</option><option>{t("affidavit")}</option><option>{t("agreement")}</option></select>
              <button className="btn gold" disabled={busy} onClick={async () => {
                setBusy(true);
                const a = await callAi("draft", draftText || t("legal_notice"), language);
                setDraftText(a ?? t("draft_generated"));
                setBusy(false);
              }}>{busy ? "…" : t("generate")}</button>
            </div>
          )}
          <textarea className="input" style={{ minHeight: 260 }} placeholder={t("draft_ph")} value={draftText} onChange={(e) => setDraftText(e.target.value)} />
          <div className="toolbar" style={{ marginTop: 14 }}>
            <button className="btn ghost small">{t("export_pdf")}</button>
            <button className="btn ghost small">{t("export_docx")}</button>
            <button className="btn ghost small" onClick={() => navigator.clipboard?.writeText(draftText)}>{t("copy")}</button>
          </div>
        </>
      )}

      {active === "analytics" && (
        <>
          <h2>{t("sec_analytics")}</h2>
          <p className="sub">{t("analytics_sub")}</p>
          <div className="stat-grid">
            <div className="stat"><b>{cases.length}</b><span>{t("total_cases")}</span></div>
            <div className="stat"><b>{cases.filter((c) => c.status !== "Closed").length}</b><span>{t("active")}</span></div>
            <div className="stat"><b>{cases.filter((c) => c.status === "Hearing").length}</b><span>{t("upcoming")}</span></div>
            <div className="stat"><b>{cases.filter((c) => c.status === "Closed").length}</b><span>{t("closed")}</span></div>
          </div>
          <div className="bars">
            <h3>{t("cases_by_status")}</h3>
            {(["Pending", "Hearing", "Closed", "Urgent"] as const).map((s) => {
              const n = cases.filter((c) => c.status === s).length;
              return (
                <div key={s} className="bar-row">
                  <span>{t("status_" + s.toLowerCase())}</span>
                  <div className="bar"><i style={{ width: cases.length ? `${(n / cases.length) * 100}%` : 0 }} /></div>
                  <span>{n}</span>
                </div>
              );
            })}
          </div>
        </>
      )}

      {showAdd && (
        <div className="modal-bg" onClick={() => setShowAdd(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{t("add_new_case")}</h3>
            <div className="form-grid">
              <label>{t("client_name")}<input className="input" value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} /></label>
              <label>{t("case_title")}<input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label>
              <label>{t("case_type")}<input className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} /></label>
              <label>{t("court_name")}<input className="input" value={form.court} onChange={(e) => setForm({ ...form, court: e.target.value })} /></label>
              <label>{t("case_number")}<input className="input" value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} /></label>
              <label>{t("opponent")}<input className="input" value={form.opponent} onChange={(e) => setForm({ ...form, opponent: e.target.value })} /></label>
              <label>{t("filing_date")}<input className="input" type="date" value={form.filing} onChange={(e) => setForm({ ...form, filing: e.target.value })} /></label>
              <label>{t("next_hearing_date")}<input className="input" type="date" value={form.hearing} onChange={(e) => setForm({ ...form, hearing: e.target.value })} /></label>
              <label>{t("priority")}
                <select className="input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                  <option value="Normal">{t("normal")}</option><option value="Urgent">{t("status_urgent")}</option>
                </select>
              </label>
              <label className="full">{t("case_description")}<textarea className="input" value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} /></label>
            </div>
            <div className="toolbar" style={{ marginTop: 18 }}>
              <button className="btn gold" onClick={addCase}>{t("save_case")}</button>
              <button className="btn ghost" onClick={() => setShowAdd(false)}>{t("cancel")}</button>
            </div>
          </div>
        </div>
      )}
      {active === "rules" && <RulesFeed who="lawyer" />}
      {active === "fees" && <FeesTracker />}
      {active === "library" && <DraftLibrary />}
      {active === "client-update" && <ClientUpdate />}
      {active === "community" && <Community language={language} />}
      {active === "call" && <Call />}
      {active === "messages" && <Chat />}
      {active === "vakalatnama" && <VakalatnamaFile />}
      {active === "mapping" && <SectionMapping />}
    </Shell>
  );
}
