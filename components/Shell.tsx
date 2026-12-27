"use client";

import Link from "next/link";
import { useState } from "react";
import { exportBackup, importBackup, type Role } from "@/lib/store";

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

  async function onImport(file: File | undefined) {
    if (!file) return;
    const ok = await importBackup(file);
    setMsg(ok ? "Backup restore ho gaya." : "Ye file sahi backup nahi hai.");
    if (ok) setTimeout(() => location.reload(), 600);
  }

  return (
    <div className="shell">
      <aside className={`sidebar${open ? " open" : ""}`}>
        <div className="brand">Insaaf<em>.</em></div>
        <div className="role-tag">{role === "civilian" ? "Civilian" : "Lawyer"}</div>
        <nav>
          {sections.map((s) => (
            <button
              key={s.id}
              className={`nav-item${active === s.id ? " active" : ""}`}
              onClick={() => {
                onSelect(s.id);
                setOpen(false);
              }}
            >
              {s.label}
            </button>
          ))}
        </nav>
        <div className="spacer" />
        <div className="side-actions">
          <button onClick={exportBackup}>⬇ Data backup download</button>
          <label>
            ⬆ Backup restore
            <input
              type="file"
              accept="application/json"
              hidden
              onChange={(e) => onImport(e.target.files?.[0])}
            />
          </label>
          {msg && <small>{msg}</small>}
          <small>Data sirf is device par hai. Backup file sambhal ke rakho.</small>
          <Link href="/" style={{ textAlign: "center", fontSize: 14, color: "#93a5bc" }}>
            Role badlo
          </Link>
        </div>
      </aside>
      <main className="main">
        <button className="menu-btn" onClick={() => setOpen(!open)}>
          ☰ Menu
        </button>
        {children}
        <p className="disclaimer">
          Insaaf jaankari deta hai, legal advice nahi. Kisi bhi asal mamle me
          qualified lawyer se salah zaroor lo.
        </p>
      </main>
    </div>
  );
}
