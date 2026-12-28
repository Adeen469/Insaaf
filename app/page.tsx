"use client";

import { useRouter } from "next/navigation";
import { loadData, saveData, type Role } from "@/lib/store";
import { LanguageSettings, useLanguage } from "@/components/Language";
import Icon from "@/components/icons";

export default function Landing() {
  const router = useRouter();
  const { t } = useLanguage();

  function choose(role: Role) {
    const data = loadData();
    data.role = role;
    saveData(data);
    router.push(role === "civilian" ? "/civilian" : "/lawyer");
  }

  return (
    <main className="landing">
      <div>
        <div className="mark" aria-hidden><Icon name="scale" size={34} /></div>
        <h1>Insaaf</h1>
        <p>{t("tagline")}</p>
        <div className="role-grid">
          <button className="role-card" onClick={() => choose("civilian")}>
            <span className="role-icon"><Icon name="users" size={24} /></span><b>I am a Civilian</b>
            <span>{t("civilianCard")}</span>
          </button>
          <button className="role-card" onClick={() => choose("lawyer")}>
            <span className="role-icon"><Icon name="briefcase" size={24} /></span><b>I am a Lawyer</b>
            <span>{t("lawyerCard")}</span>
          </button>
        </div>
        <div className="landing-lang">
          <LanguageSettings dark />
        </div>
        <p className="note">{t("noLogin")}</p>
      </div>
    </main>
  );
}
