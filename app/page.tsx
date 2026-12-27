"use client";

import { useRouter } from "next/navigation";
import { loadData, saveData, type Role } from "@/lib/store";

export default function Landing() {
  const router = useRouter();

  function choose(role: Role) {
    const data = loadData();
    data.role = role;
    saveData(data);
    router.push(role === "civilian" ? "/civilian" : "/lawyer");
  }

  return (
    <main className="landing">
      <div>
        <div className="mark" aria-hidden>⚖</div>
        <h1>Insaaf</h1>
        <p>
          Apni legal situation samjho, Constitution aur kanoon seekho — ya apni
          puri law practice ek jagah chalao.
        </p>
        <div className="role-grid">
          <button className="role-card" onClick={() => choose("civilian")}>
            <b>I am a Civilian</b>
            <span>Who is Criminal analysis, law seekhna aur apna AI assistant.</span>
          </button>
          <button className="role-card" onClick={() => choose("lawyer")}>
            <b>I am a Lawyer</b>
            <span>Cases, hearings, documents aur AI tools — sab ek dashboard me.</span>
          </button>
        </div>
        <p className="note">
          Koi login nahi. Aapka data sirf aapke device par rehta hai.
        </p>
      </div>
    </main>
  );
}
