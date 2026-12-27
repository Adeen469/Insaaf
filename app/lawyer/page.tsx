"use client";

import { useState } from "react";
import Shell from "@/components/Shell";

const SECTIONS = [
  { id: "cases", label: "Case Management" },
  { id: "hearings", label: "Hearing & Reminders" },
  { id: "vault", label: "Document Vault" },
  { id: "summarizer", label: "AI Case Summarizer" },
  { id: "recommender", label: "Smart Section Recommender" },
  { id: "drafts", label: "Draft Generator" },
  { id: "analytics", label: "Analytics" },
];

const CARDS = [
  { id: "cases", icon: "🗂", title: "Total Cases", text: "Saare cases ek table me — status, court, next hearing.", phase: "Phase 3" },
  { id: "hearings", icon: "📅", title: "Upcoming Hearings", text: "Aane wali dates aur reminder, kuch miss nahi hoga.", phase: "Phase 3" },
  { id: "vault", icon: "🔐", title: "Document Vault", text: "Case documents surakshit, search ke saath — sirf is device par.", phase: "Phase 3" },
  { id: "summarizer", icon: "✨", title: "AI Tools", text: "Summarizer, section recommender aur draft generator.", phase: "Phase 4" },
];

export default function Lawyer() {
  const [active, setActive] = useState("cases");

  return (
    <Shell role="lawyer" sections={SECTIONS} active={active} onSelect={setActive}>
      <h2>{SECTIONS.find((s) => s.id === active)?.label}</h2>
      <p className="sub">Aapki practice, ek jagah.</p>
      {active === "cases" ? (
        <div className="cards">
          {CARDS.map((c) => (
            <button key={c.id} className="card" onClick={() => setActive(c.id)}>
              <div className="icon">{c.icon}</div>
              <b>{c.title}</b>
              <span>{c.text}</span>
              <br />
              <span className="phase">{c.phase} me aa raha hai</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="empty">
          Phase 1 (skeleton) tayyar hai. Ye feature plan ke hisaab se agle
          phases me aayega — docs/PLAN.md dekho.
        </div>
      )}
    </Shell>
  );
}
