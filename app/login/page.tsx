"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loadData, saveData, type Role } from "@/lib/store";
import { useLanguage } from "@/components/Language";
import Icon from "@/components/icons";
import { supabase, supabaseConfigured } from "@/lib/supabase";

// Abhi device-local login: naam + email is device par save hota hai.
// Asal account (password/OTP + server) auth phase me aayega — password yahan
// manga hi nahi jata, taaki koi plain password kahin store na ho.
export default function Login() {
  const router = useRouter();
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("civilian");
  const [error, setError] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return setError("Naam likho.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Sahi email likho.");
    const sb = supabase();
    if (sb && !otpSent) {
      const { error: err } = await sb.auth.signInWithOtp({ email: email.trim() });
      if (err) return setError("OTP nahi bheja gaya, dobara try karo.");
      setOtpSent(true);
      return;
    }
    if (sb && otpSent) {
      const { data: auth, error: err } = await sb.auth.verifyOtp({
        email: email.trim(), token: otp.trim(), type: "email",
      });
      if (err || !auth.user) return setError("OTP galat hai, email check karke dobara daalo.");
      await sb.from("profiles").upsert({
        id: auth.user.id, name: name.trim(), email: email.trim(), role,
      });
    }
    const data = loadData();
    data.profile = { name: name.trim(), email: email.trim() };
    data.role = role;
    saveData(data);
    router.push(role === "civilian" ? "/civilian" : "/lawyer");
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={submit}>
        <div className="brand login-brand">
          <span className="brand-mark"><Icon name="scale" size={22} /></span>
          <span>Insaaf<em>.</em></span>
        </div>
        <h1>Login</h1>
        <p className="sub">{t("noLogin")}</p>
        <div className="role-switch login-role">
          <button type="button" className={role === "civilian" ? "active" : ""} onClick={() => setRole("civilian")}>
            {t("civilian")}
          </button>
          <button type="button" className={role === "lawyer" ? "active" : ""} onClick={() => setRole("lawyer")}>
            {t("lawyer")}
          </button>
        </div>
        <label>
          Naam
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </label>
        <label>
          Email
          <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </label>
        {otpSent && (
          <label>
            Email par aaya OTP
            <input className="input" inputMode="numeric" value={otp} onChange={(e) => setOtp(e.target.value)} />
          </label>
        )}
        {error && <p className="login-error">{error}</p>}
        <button className="btn enter-btn" type="submit">
          {otpSent ? "OTP confirm karo" : "Login"} <Icon name="arrow" size={17} />
        </button>
        <a className="change-role" href="/">{t("changeRole")}</a>
      </form>
    </main>
  );
}
