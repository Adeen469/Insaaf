"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { DEFAULT_LANGUAGE, LANGUAGES, TRANSLATED, languageInfo, translate } from "@/lib/i18n";
import { loadData, saveData } from "@/lib/store";

interface LanguageState {
  language: string;
  setLanguage: (code: string) => void;
  translateAiHistory: boolean;
  setTranslateAiHistory: (on: boolean) => void;
  t: (key: string) => string;
}

const Ctx = createContext<LanguageState>({
  language: DEFAULT_LANGUAGE,
  setLanguage: () => {},
  translateAiHistory: false,
  setTranslateAiHistory: () => {},
  t: (key) => translate(DEFAULT_LANGUAGE, key),
});

export function useLanguage() {
  return useContext(Ctx);
}

export default function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState(DEFAULT_LANGUAGE);
  const [translateAiHistory, setTranslateAiHistoryState] = useState(false);

  useEffect(() => {
    const d = loadData();
    if (d.language) setLanguageState(d.language);
    setTranslateAiHistoryState(Boolean(d.translateAiHistory));
  }, []);

  useEffect(() => {
    const info = languageInfo(language);
    document.documentElement.lang = language === "hinglish" ? "hi-Latn" : language;
    document.documentElement.dir = info.dir;
  }, [language]);

  function setLanguage(code: string) {
    setLanguageState(code);
    saveData({ ...loadData(), language: code });
  }

  function setTranslateAiHistory(on: boolean) {
    setTranslateAiHistoryState(on);
    saveData({ ...loadData(), translateAiHistory: on });
  }

  return (
    <Ctx.Provider
      value={{
        language,
        setLanguage,
        translateAiHistory,
        setTranslateAiHistory,
        t: (key) => translate(language, key),
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

// Settings wala language dropdown + AI history toggle.
// Landing aur dono side ke sidebar me yahi use hota hai.
export function LanguageSettings({ dark = false }: { dark?: boolean }) {
  const { language, setLanguage, translateAiHistory, setTranslateAiHistory, t } = useLanguage();
  return (
    <div className={`lang-settings${dark ? " dark" : ""}`}>
      <label>
        {t("language")}
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code}>
              {l.native} — {l.name}
            </option>
          ))}
        </select>
      </label>
      <label className="lang-check">
        <input
          type="checkbox"
          checked={translateAiHistory}
          onChange={(e) => setTranslateAiHistory(e.target.checked)}
        />
        {t("aiHistory")}
      </label>
      <small>{t("aiHistoryHelp")}</small>
      {!TRANSLATED.has(language) && <small>{t("translationSoon")}</small>}
    </div>
  );
}
