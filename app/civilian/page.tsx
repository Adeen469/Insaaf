"use client";

import { useState } from "react";
import Shell from "@/components/Shell";

const SECTIONS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "law-search", label: "Law Search" },
  { id: "assistant", label: "AI Assistant" },
  { id: "case-tracker", label: "Case Tracker" },
  { id: "memory-bank", label: "Memory Bank" },
];

const CARDS = [
  {
    id: "who-is-criminal",
    icon: "🔍",
    title: "Who is Criminal",
    text: "Jo hua, wo step-by-step batao. AI samjhayege ki prima facie galti kiski lagti hai aur kaunse sections lag sakte hain.",
  },
  {
    id: "constitution",
    icon: "📜",
    title: "Learn about Constitution",
    text: "Khud search karke seekho (IPC / BNS / Article) ya AI se samjho — simple bhasha me.",
  },
  {
    id: "assistant",
    icon: "🤖",
    title: "My Assistant",
    text: "Apni situation par AI se baat karo. Chat history is device par save rahegi.",
  },
];

export default function Civilian() {
  const [active, setActive] = useState("dashboard");

  return (
    <Shell role="civilian" sections={SECTIONS} active={active} onSelect={setActive}>
      {active === "dashboard" ? (
        <>
          <h2>Dashboard</h2>
          <p className="sub">Kahan se shuru karna hai?</p>
          <div className="cards">
            {CARDS.map((c) => (
              <button key={c.id} className="card" onClick={() => setActive(c.id)}>
                <div className="icon">{c.icon}</div>
                <b>{c.title}</b>
                <span>{c.text}</span>
                <br />
                <span className="phase">Phase 2 me aa raha hai</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <h2>{SECTIONS.find((s) => s.id === active)?.label ?? "Civilian"}</h2>
          <p className="sub">Ye hissa agle phase me ban raha hai.</p>
          <div className="empty">
            Phase 1 (skeleton) tayyar hai. Ye feature Phase 2 me aayega —
            plan docs/PLAN.md me hai.
          </div>
        </>
      )}
    </Shell>
  );
}
