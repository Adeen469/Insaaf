"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { exportBackup, importBackup, loadData, saveData, type Role } from "@/lib/store";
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
  const [menu, setMenu] = useState(false);
  const [msg, setMsg] = useState("");
  const [profile, setProfile] = useState<{ name: string; email: string } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    setProfile(loadData().profile);
  }, []);

  useEffect(() => {
    function close(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenu(false);
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  async function onImport(file: File | undefined) {
    if (!file) return;
    const ok = await importBackup(file);
    setMsg(ok ? t("restored") : t("badBackup"));
    if (ok) setTimeout(() => location.reload(), 600);
  }

  function logout() {
    const data = loadData();
    data.profile = null;
    saveData(data);
    setProfile(null);
    setMenu(false);
  }

  const initials = profile
    ? profile.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase()
    : "";

  return (
    <div className="shell">
      <aside className={`sidebar${open ? " open" : ""}`}>
        <Link href="/" className="brand">
          <span className="brand-mark"><Icon name="scale" size={22} /></span>
          <span>Insaaf<em>.</em></span>
        </Link>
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
        <div className="nav-right" ref={menuRef}>
          {profile ? (
            <>
              <button className="profile-btn" onClick={() => setMenu(!menu)} aria-haspopup="menu" aria-expanded={menu}>
                <span className="avatar-dot">{initials}</span>
                <span className="profile-name">{profile.name.split(" ")[0]}</span>
              </button>
              {menu && (
                <div className="profile-menu" role="menu">
                  <div className="profile-head">
                    <b>{profile.name}</b>
                    <span>{profile.email}</span>
                    <span className="chip">{t(role)}</span>
                  </div>
                  <div className="settings-title">{t("settings")}</div>
                  <LanguageSettings />
                  <button className="menu-item" onClick={exportBackup}>{t("backup")}</button>
                  <label className="menu-item">
                    {t("restore")}
                    <input type="file" accept="application/json" hidden onChange={(e) => onImport(e.target.files?.[0])} />
                  </label>
                  {msg && <small>{msg}</small>}
                  <small>{t("dataNote")}</small>
                  <Link href="/" className="menu-item">{t("changeRole")}</Link>
                  <button className="menu-item danger" onClick={logout}>Logout</button>
                </div>
              )}
            </>
          ) : (
            <Link href="/login" className="btn login-btn">Login</Link>
          )}
        </div>
        {/* Mobile drawer settings */}
        <div className="side-actions">
          <div className="settings-title">{t("settings")}</div>
          <LanguageSettings dark />
          <button onClick={exportBackup}>{t("backup")}</button>
          <label>
            {t("restore")}
            <input type="file" accept="application/json" hidden onChange={(e) => onImport(e.target.files?.[0])} />
          </label>
          {msg && <small>{msg}</small>}
          <small>{t("dataNote")}</small>
          <Link href="/" className="change-role">{t("changeRole")}</Link>
        </div>
      </aside>
      <main className="main">
        <button className="menu-btn" onClick={() => setOpen(!open)}>
          {t("menu")}
        </button>
        {children}
        <p className="disclaimer">{t("disclaimer")}</p>
      </main>
      <nav className="bottom-nav" aria-label="Primary">
        {sections.slice(0, 5).map((s) => {
          const label = t(`sec_${s.id}`);
          return (
            <button key={s.id} className={active === s.id ? "active" : ""} onClick={() => onSelect(s.id)}>
              <Icon name={SECTION_ICONS[s.id] ?? "scale"} size={20} />
              <span>{(label.startsWith("sec_") ? s.label : label).split(" ")[0]}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
