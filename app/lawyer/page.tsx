"use client";

import { useEffect, useMemo, useState } from "react";
import Shell from "@/components/Shell";
import { loadData, saveData } from "@/lib/store";

const SECTIONS = [
  { id: "cases", label: "Case Management" },
  { id: "hearings", label: "Hearing & Reminders" },
  { id: "vault", label: "Document Vault" },
  { id: "summarizer", label: "AI Case Summarizer" },
  { id: "recommender", label: "Smart Section Recommender" },
  { id: "drafts", label: "Draft Generator" },
  { id: "analytics", label: "Analytics" },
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
  const [summaryOut, setSummaryOut] = useState(false);
  const [scenario, setScenario] = useState("");
  const [recOut, setRecOut] = useState(false);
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
            <div className="grow"><h2>Case Management</h2><p className="sub" style={{ margin: 0 }}>🔔 Alerts: upcoming hearing, urgent case, missing document</p></div>
            <button className="btn gold" onClick={() => setShowAdd(true)}>+ Add New Case</button>
          </div>
          <div className="stat-grid">
            <div className="stat"><b>{cases.length}</b><span>Total cases</span></div>
            <div className="stat"><b>{cases.filter((c) => c.status !== "Closed").length}</b><span>Active cases</span></div>
            <div className="stat"><b>{cases.filter((c) => c.status === "Hearing").length}</b><span>Upcoming hearings</span></div>
            <div className="stat"><b>{cases.filter((c) => c.status === "Closed").length}</b><span>Closed cases</span></div>
          </div>
          <div className="toolbar">
            <input className="input grow" placeholder="Search case / client / court…" value={query} onChange={(e) => setQuery(e.target.value)} />
            <select className="input" style={{ width: 170 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              {["All", "Pending", "Hearing", "Closed", "Urgent"].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Case ID</th><th>Client</th><th>Title</th><th>Court</th><th>Next Hearing</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id}>
                    <td>{c.id}</td><td>{c.client}</td><td>{c.title}</td><td>{c.court}</td><td>{c.nextHearing}</td>
                    <td><span className={`chip ${badge(c.status)}`}>{c.status}</span></td>
                    <td>
                      <button className="btn ghost small" onClick={() => setView(c)}>View</button>{" "}
                      <button className="btn ghost small" onClick={() => setActive("vault")}>Documents</button>{" "}
                      <button className="btn ghost small" onClick={() => {
                        const next = cases.filter((x) => x.id !== c.id);
                        setCases(next); saveData({ ...loadData(), cases: next });
                      }}>Delete</button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && <tr><td colSpan={7}>Koi case nahi mila.</td></tr>}
              </tbody>
            </table>
          </div>
        </>
      )}

      {active === "cases" && view && (
        <>
          <button className="btn ghost small" onClick={() => setView(null)}>← Saare cases</button>
          <h2 style={{ marginTop: 16 }}>{view.title}</h2>
          <p className="sub">{view.id} · {view.client} · {view.court}</p>
          <div className="tabs">
            {["Overview", "Hearings", "Documents", "Notes"].map((t) => (
              <button key={t} className={`tab${tab === t ? " active" : ""}`} onClick={() => setTab(t)}>{t}</button>
            ))}
          </div>
          <div className="panel">
            {tab === "Overview" && <p>Status: <span className={`chip ${badge(view.status)}`}>{view.status}</span><br />Next hearing: {view.nextHearing}<br />Court: {view.court}</p>}
            {tab === "Hearings" && <p>Is case ki hearings yaha aayengi. Agli: {view.nextHearing}</p>}
            {tab === "Documents" && <p>Is case ke documents Document Vault me milenge.</p>}
            {tab === "Notes" && <textarea className="input" placeholder="Case notes likho…" />}
          </div>
        </>
      )}

      {active === "hearings" && (
        <>
          <div className="toolbar">
            <div className="grow"><h2>Hearing & Reminder Manager</h2><p className="sub" style={{ margin: 0 }}>Aaj: {new Date().toLocaleDateString("en-IN")} · 🔔 {cases.filter((c) => c.status === "Hearing").length} reminders</p></div>
            <button className="btn gold">+ Add Hearing</button>
          </div>
          <div className="stat-grid">
            <div className="stat"><b>{cases.find((c) => c.status === "Hearing")?.nextHearing ?? "—"}</b><span>Next hearing</span></div>
            <div className="stat"><b>{cases.filter((c) => c.status === "Hearing").length}</b><span>This week</span></div>
            <div className="stat"><b>0</b><span>Missed</span></div>
          </div>
          <div className="tabs">
            {["List", "Calendar"].map((v) => (
              <button key={v} className={`tab${hearingView === v ? " active" : ""}`} onClick={() => setHearingView(v)}>{v} View</button>
            ))}
          </div>
          {hearingView === "List" ? (
            <div className="table-wrap"><table>
              <thead><tr><th>Case</th><th>Client</th><th>Court</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>{cases.map((c) => (
                <tr key={c.id}><td>{c.title}</td><td>{c.client}</td><td>{c.court}</td><td>{c.nextHearing}</td>
                <td><span className={`chip ${badge(c.status)}`}>{c.status}</span></td>
                <td><button className="btn ghost small">Mark Completed</button></td></tr>
              ))}</tbody>
            </table></div>
          ) : (
            <div className="empty">Calendar view — mahine ki hearings yaha dikhengi (UI).</div>
          )}
          <p className="disclaimer">Reminder browser notification + in-app alert se aayega, koi paid service nahi.</p>
        </>
      )}

      {active === "vault" && (
        <>
          <div className="toolbar">
            <div className="grow"><h2>Legal Document Vault</h2><p className="sub" style={{ margin: 0 }}>Documents sirf is device par, case/client tag ke saath.</p></div>
            <label className="btn gold" style={{ cursor: "pointer" }}>
              ⬆ Upload
              <input type="file" hidden onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setDocs([...docs, { name: f.name, tag: "Untagged", date: new Date().toLocaleDateString("en-IN") }]);
              }} />
            </label>
          </div>
          <div className="toolbar"><input className="input grow" placeholder="Document search karo…" /></div>
          {docs.length === 0 ? <div className="empty">No documents uploaded.<br />Upload button se pehla document jodo.</div> : (
            <div className="law-list">{docs.map((d, i) => (
              <div key={i} className="law-card"><b>{d.name}</b><p><span className="chip">{d.tag}</span> {d.date}</p></div>
            ))}</div>
          )}
        </>
      )}

      {active === "summarizer" && (
        <>
          <h2>AI Case Summarizer</h2>
          <p className="sub">Case ka text paste karo, structured summary milegi.</p>
          <textarea className="input" placeholder="Case text yaha paste karo…" value={summaryIn} onChange={(e) => setSummaryIn(e.target.value)} style={{ minHeight: 170 }} />
          <div className="toolbar" style={{ marginTop: 14 }}>
            <select className="input" style={{ width: 190 }}><option>AI Model: Default</option><option>AI Model: Fast</option></select>
            <button className="btn gold" onClick={() => setSummaryOut(true)}>Summarize</button>
          </div>
          {summaryOut && (
            <div className="panel">
              <h3>Summary</h3>
              <p><b>Key facts:</b> AI backend judne par yaha aayenge.</p>
              <p><b>Parties:</b> —</p>
              <p><b>Important sections:</b> —</p>
              <p><b>Conclusion:</b> —</p>
              <div className="toolbar" style={{ marginTop: 14 }}>
                <button className="btn ghost small">Copy</button>
                <button className="btn ghost small">Download</button>
                <button className="btn ghost small">🔊 Speak</button>
              </div>
            </div>
          )}
        </>
      )}

      {active === "recommender" && (
        <>
          <h2>Smart Section Recommender</h2>
          <p className="sub">Case scenario likho, relevant sections suggest honge.</p>
          <textarea className="input" placeholder="Scenario likho… (jaise: kisi ne dhokha dekar paise liye)" value={scenario} onChange={(e) => setScenario(e.target.value)} />
          <div className="toolbar" style={{ marginTop: 14 }}>
            <button className="btn gold" onClick={() => setRecOut(true)}>Sections suggest karo</button>
          </div>
          {recOut && (
            <div className="grid2">
              {[
                { n: "BNS 318", t: "Cheating", r: "Dhokha dekar property lene par ye section lagta hai (sample UI)." },
                { n: "BNS 303", t: "Theft", r: "Bina ijazat cheez lene par (sample UI)." },
              ].map((s) => (
                <div key={s.n} className="panel">
                  <span className="chip green">{s.n}</span>
                  <h3 style={{ marginTop: 10 }}>{s.t}</h3>
                  <p>{s.r}</p>
                  <div className="toolbar" style={{ marginTop: 12 }}>
                    <button className="btn ghost small">View full law</button>
                    <button className="btn ghost small">Ask AI</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {active === "drafts" && (
        <>
          <h2>Draft Generator</h2>
          <p className="sub">AI se draft banao ya khud likho.</p>
          <div className="tabs">
            {["AI Draft", "Manual Draft"].map((t) => (
              <button key={t} className={`tab${draftTab === t ? " active" : ""}`} onClick={() => setDraftTab(t)}>{t}</button>
            ))}
          </div>
          {draftTab === "AI Draft" && (
            <div className="toolbar">
              <select className="input" style={{ width: 200 }}><option>Legal Notice</option><option>Affidavit</option><option>Agreement</option></select>
              <button className="btn gold" onClick={() => setDraftText("Draft yaha generate hoga jab AI backend judega. Abhi ye sirf UI hai — aap isey edit kar sakte ho.")}>Generate</button>
            </div>
          )}
          <textarea className="input" style={{ minHeight: 260 }} placeholder="Draft yaha likho / edit karo…" value={draftText} onChange={(e) => setDraftText(e.target.value)} />
          <div className="toolbar" style={{ marginTop: 14 }}>
            <button className="btn ghost small">Export PDF</button>
            <button className="btn ghost small">Export DOCX</button>
            <button className="btn ghost small" onClick={() => navigator.clipboard?.writeText(draftText)}>Copy</button>
          </div>
        </>
      )}

      {active === "analytics" && (
        <>
          <h2>Lawyer Analytics</h2>
          <p className="sub">Aapki practice ek nazar me.</p>
          <div className="stat-grid">
            <div className="stat"><b>{cases.length}</b><span>Total cases</span></div>
            <div className="stat"><b>{cases.filter((c) => c.status !== "Closed").length}</b><span>Active</span></div>
            <div className="stat"><b>{cases.filter((c) => c.status === "Hearing").length}</b><span>Upcoming hearings</span></div>
            <div className="stat"><b>{cases.filter((c) => c.status === "Closed").length}</b><span>Closed</span></div>
          </div>
          <div className="bars">
            <h3>Cases by status</h3>
            {(["Pending", "Hearing", "Closed", "Urgent"] as const).map((s) => {
              const n = cases.filter((c) => c.status === s).length;
              return (
                <div key={s} className="bar-row">
                  <span>{s}</span>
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
            <h3>Add New Case</h3>
            <div className="form-grid">
              <label>Client Name<input className="input" value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} /></label>
              <label>Case Title<input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label>
              <label>Case Type<input className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} /></label>
              <label>Court Name<input className="input" value={form.court} onChange={(e) => setForm({ ...form, court: e.target.value })} /></label>
              <label>Case Number<input className="input" value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} /></label>
              <label>Opponent Party<input className="input" value={form.opponent} onChange={(e) => setForm({ ...form, opponent: e.target.value })} /></label>
              <label>Filing Date<input className="input" type="date" value={form.filing} onChange={(e) => setForm({ ...form, filing: e.target.value })} /></label>
              <label>Next Hearing Date<input className="input" type="date" value={form.hearing} onChange={(e) => setForm({ ...form, hearing: e.target.value })} /></label>
              <label>Priority
                <select className="input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                  <option>Normal</option><option>Urgent</option>
                </select>
              </label>
              <label className="full">Case Description<textarea className="input" value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} /></label>
            </div>
            <div className="toolbar" style={{ marginTop: 18 }}>
              <button className="btn gold" onClick={addCase}>Save Case</button>
              <button className="btn ghost" onClick={() => setShowAdd(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}
