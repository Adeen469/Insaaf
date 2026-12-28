"use client";

import Link from "next/link";
import { useState } from "react";
import { exportBackup, importBackup, type Role } from "@/lib/store";
import { LanguageSettings, useLanguage } from "@/components/Language";
import Icon, { SECTION_ICONS } from "@/components/icons";

export interface Section {
  id: string;
  label: string;
}

export default function Shell({
  role,
  sections,
  active,
  onSelect,
  children,
}: {
  role: Role;
  sections: Section[];
  active: string;
  onSelect: (id: string) => void;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const { t } = useLanguage();

  async function onImport(file: File | undefined) {
    if (!file) return;
    const ok = await importBackup(file);
    setMsg(ok ? t("restored") : t("badBackup"));
    if (ok) setTimeout(() => location.reload(), 600);
  }

  return (
    <div className="shell">
      <aside className={`sidebar${open ? " open" : ""}`}>
        <div className="brand"><span className="brand-mark"><Icon name="scale" size={22} /></span><span>Insaaf<em>.</em></span></div>
        <div className="role-switch">
          <Link href="/civilian" className={role === "civilian" ? "active" : ""}>{t("civilian")}</Link>
          <Link href="/lawyer" className={role === "lawyer" ? "active" : ""}>{t("lawyer")}</Link>
        </div>
        <nav>
          {sections.map((s) => {
            const label = t(`sec_${s.id}`);
            return (
              <button
                key={s.id}
                className={`nav-item${active === s.id ? " active" : ""}`}
                onClick={() => {
                  onSelect(s.id);
                  setOpen(false);
                }}
              >
                <Icon name={SECTION_ICONS[s.id] ?? "scale"} size={19} />
                <span>{label.startsWith("sec_") ? s.label : label}</span>
              </button>
            );
          })}
        </nav>
        <div className="spacer" />
        <div className="side-actions">
          <div className="settings-title">{t("settings")}</div>
          <LanguageSettings dark />
          <button onClick={exportBackup}>{t("backup")}</button>
          <label>
            {t("restore")}
            <input
              type="file"
              accept="application/json"
              hidden
              onChange={(e) => onImport(e.target.files?.[0])}
            />
          </label>
          {msg && <small>{msg}</small>}
          <small>{t("dataNote")}</small>
          <Link href="/" className="change-role">
            {t("changeRole")}
          </Link>
        </div>
      </aside>
      <main className="main">
        <button className="menu-btn" onClick={() => setOpen(!open)}>
          {t("menu")}
        </button>
        {children}
        <p className="disclaimer">{t("disclaimer")}</p>
      </main>
    </div>
  );
}
