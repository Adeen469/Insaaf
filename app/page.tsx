"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loadData, saveData, type Role } from "@/lib/store";
import { LanguageSettings, useLanguage } from "@/components/Language";
import Icon from "@/components/icons";

// AI Studio design jaisa split layout: left obsidian brand panel, right role selection.
export default function Landing() {
  const router = useRouter();
  const { t } = useLanguage();
  const [selected, setSelected] = useState<Role>("civilian");

  function enter() {
    const data = loadData();
    data.role = selected;
    saveData(data);
    router.push(selected === "civilian" ? "/civilian" : "/lawyer");
  }

  return (
    <main className="landing-split">
      <section className="brand-panel">
        <svg aria-hidden viewBox="0 0 420 420" className="brand-geo" fill="none" stroke="currentColor" strokeWidth="0.75">
          <circle cx="210" cy="210" r="180" /><circle cx="210" cy="210" r="132" /><circle cx="210" cy="210" r="84" />
          <line x1="210" y1="16" x2="210" y2="404" /><line x1="16" y1="210" x2="404" y2="210" />
          <rect x="92" y="92" width="236" height="236" rx="22" transform="rotate(45 210 210)" />
        </svg>
        <div className="brand-top">
          <span className="brand-mark"><Icon name="scale" size={20} /></span>
          <span className="brand-name">Insaaf</span>
        </div>
        <div className="brand-hero">
          <p className="eyebrow">{t("settings") === "Settings" ? "Private Legal Chambers" : "Insaaf"}</p>
          <h1>{t("tagline")}</h1>
        </div>
        <div className="brand-stats">
          <div><b>24</b><span>Languages &amp; RTL</span></div>
          <div><b>2</b><span>Civilian · Lawyer</span></div>
          <div><b>0</b><span>Login</span></div>
        </div>
      </section>

      <section className="role-panel">
        <div className="role-inner">
          <h2>I am a Civilian / I am a Lawyer</h2>
          <p className="sub">{t("tagline")}</p>
          <div className="role-list" role="radiogroup" aria-label="Select workspace role">
            {([
              { role: "civilian" as Role, icon: "users", title: "I am a Civilian", text: t("civilianCard") },
              { role: "lawyer" as Role, icon: "briefcase", title: "I am a Lawyer", text: t("lawyerCard") },
            ]).map((r) => (
              <button
                key={r.role}
                role="radio"
                aria-checked={selected === r.role}
                className={`role-row${selected === r.role ? " selected" : ""}`}
                onClick={() => setSelected(r.role)}
                onDoubleClick={enter}
              >
                <span className="role-icon"><Icon name={r.icon} size={22} /></span>
                <span className="role-text"><b>{r.title}</b><span>{r.text}</span></span>
                <span className="radio-dot" aria-hidden />
              </button>
            ))}
          </div>
          <button className="btn enter-btn" onClick={enter}>
            {selected === "civilian" ? "I am a Civilian" : "I am a Lawyer"}
            <Icon name="arrow" size={17} />
          </button>
          <div className="landing-lang light">
            <LanguageSettings />
          </div>
          <p className="note">{t("noLogin")}</p>
        </div>
      </section>
    </main>
  );
}
