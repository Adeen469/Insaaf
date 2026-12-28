// Insaaf language system.
// India ki 22 scheduled languages + English + Hinglish = 24 options.
// Nayi language ka translation jodna ho to bas STRINGS me us code ka block banao;
// jo key missing hogi wo English me dikhegi (galat translation se behtar hai).
export interface Language {
  code: string;
  name: string;
  native: string;
  dir: "ltr" | "rtl";
}

export const LANGUAGES: Language[] = [
  { code: "hinglish", name: "Hinglish", native: "Hinglish (Roman Hindi)", dir: "ltr" },
  { code: "en", name: "English", native: "English", dir: "ltr" },
  { code: "hi", name: "Hindi", native: "हिन्दी", dir: "ltr" },
  { code: "as", name: "Assamese", native: "অসমীয়া", dir: "ltr" },
  { code: "bn", name: "Bengali", native: "বাংলা", dir: "ltr" },
  { code: "brx", name: "Bodo", native: "बड़ो", dir: "ltr" },
  { code: "doi", name: "Dogri", native: "डोगरी", dir: "ltr" },
  { code: "gu", name: "Gujarati", native: "ગુજરાતી", dir: "ltr" },
  { code: "kn", name: "Kannada", native: "ಕನ್ನಡ", dir: "ltr" },
  { code: "ks", name: "Kashmiri", native: "کٲشیر", dir: "rtl" },
  { code: "kok", name: "Konkani", native: "कोंकणी", dir: "ltr" },
  { code: "mai", name: "Maithili", native: "मैथिली", dir: "ltr" },
  { code: "ml", name: "Malayalam", native: "മലയാളം", dir: "ltr" },
  { code: "mni", name: "Manipuri", native: "মৈতৈলোন্", dir: "ltr" },
  { code: "mr", name: "Marathi", native: "मराठी", dir: "ltr" },
  { code: "ne", name: "Nepali", native: "नेपाली", dir: "ltr" },
  { code: "or", name: "Odia", native: "ଓଡ଼ିଆ", dir: "ltr" },
  { code: "pa", name: "Punjabi", native: "ਪੰਜਾਬੀ", dir: "ltr" },
  { code: "sa", name: "Sanskrit", native: "संस्कृतम्", dir: "ltr" },
  { code: "sat", name: "Santali", native: "ᱥᱟᱱᱛᱟᱲᱤ", dir: "ltr" },
  { code: "sd", name: "Sindhi", native: "سنڌي", dir: "rtl" },
  { code: "ta", name: "Tamil", native: "தமிழ்", dir: "ltr" },
  { code: "te", name: "Telugu", native: "తెలుగు", dir: "ltr" },
  { code: "ur", name: "Urdu", native: "اردو", dir: "rtl" },
];

export const DEFAULT_LANGUAGE = "hinglish";

// Saari 24 languages ke UI translations ready hain
// (Hinglish/English/Hindi yaha, baaki 21 lib/i18n-extra.ts me).
export const TRANSLATED = new Set(LANGUAGES.map((l) => l.code));

import { EXTRA } from "./i18n-extra";
import { SCREEN_EN, SCREEN_HI, SCREEN_HINGLISH } from "./i18n-screen";
import { SCREEN_A } from "./i18n-screen-a";
import { SCREEN_B } from "./i18n-screen-b";
import { SCREEN_C } from "./i18n-screen-c";
import { SCREEN_D } from "./i18n-screen-d";

type Dict = Record<string, string>;

const en: Dict = {
  settings: "Settings",
  language: "Language",
  aiHistory: "Translate AI history too",
  aiHistoryHelp:
    "On: old AI chats also show in the selected language (original stays saved). Off: old chats stay in their original language, only new AI replies use the selected language.",
  translationSoon: "Full translation for this language is coming soon. Some text may show in English for now.",
  backup: "⬇ Download data backup",
  restore: "⬆ Restore backup",
  restored: "Backup restored.",
  badBackup: "This file is not a valid backup.",
  dataNote: "Data stays only on this device. Keep the backup file safe.",
  changeRole: "Change role",
  menu: "☰ Menu",
  disclaimer:
    "Insaaf provides information, not legal advice. For any real matter, please consult a qualified lawyer.",
  civilian: "Civilian",
  lawyer: "Lawyer",
  tagline:
    "Understand your legal situation, learn the Constitution and laws — or run your entire law practice in one place.",
  civilianCard: "Who is Criminal analysis, learning the law, and your own AI assistant.",
  lawyerCard: "Cases, hearings, documents and AI tools — all in one dashboard.",
  noLogin: "No login. Your data stays only on your device.",
  "sec_dashboard": "Dashboard",
  "sec_who-is-criminal": "Who is Criminal",
  "sec_law-search": "Law Search",
  "sec_assistant": "AI Assistant",
  "sec_case-tracker": "Case Tracker",
  "sec_memory-bank": "Memory Bank",
  "sec_cases": "Case Management",
  "sec_hearings": "Hearing & Reminders",
  "sec_vault": "Document Vault",
  "sec_summarizer": "AI Case Summarizer",
  "sec_recommender": "Smart Section Recommender",
  "sec_drafts": "Draft Generator",
  "sec_analytics": "Analytics",
};

const hinglish: Dict = {
  settings: "Settings",
  language: "Language (Bhasha)",
  aiHistory: "AI history bhi translate karo",
  aiHistoryHelp:
    "On: purani AI chats bhi chuni hui language me dikhengi (original save rahega). Off: purani chats apni original language me rahengi, sirf naye AI jawab chuni hui language me aayenge.",
  translationSoon: "Is language ka pura translation jald aa raha hai. Abhi kuch text English me dikh sakta hai.",
  backup: "⬇ Data backup download",
  restore: "⬆ Backup restore",
  restored: "Backup restore ho gaya.",
  badBackup: "Ye file sahi backup nahi hai.",
  dataNote: "Data sirf is device par hai. Backup file sambhal ke rakho.",
  changeRole: "Role badlo",
  menu: "☰ Menu",
  disclaimer:
    "Insaaf jaankari deta hai, legal advice nahi. Kisi bhi asal mamle me qualified lawyer se salah zaroor lo.",
  civilian: "Civilian",
  lawyer: "Lawyer",
  tagline:
    "Apni legal situation samjho, Constitution aur kanoon seekho — ya apni puri law practice ek jagah chalao.",
  civilianCard: "Who is Criminal analysis, law seekhna aur apna AI assistant.",
  lawyerCard: "Cases, hearings, documents aur AI tools — sab ek dashboard me.",
  noLogin: "Koi login nahi. Aapka data sirf aapke device par rehta hai.",
};

const hi: Dict = {
  settings: "सेटिंग्स",
  language: "भाषा",
  aiHistory: "AI हिस्ट्री भी अनुवाद करो",
  aiHistoryHelp:
    "चालू: पुरानी AI चैट भी चुनी हुई भाषा में दिखेगी (मूल सुरक्षित रहेगा)। बंद: पुरानी चैट अपनी मूल भाषा में रहेगी, केवल नए AI जवाब चुनी हुई भाषा में आएंगे।",
  translationSoon: "इस भाषा का पूरा अनुवाद जल्द आ रहा है। अभी कुछ पाठ अंग्रेज़ी में दिख सकता है।",
  backup: "⬇ डेटा बैकअप डाउनलोड",
  restore: "⬆ बैकअप रीस्टोर",
  restored: "बैकअप रीस्टोर हो गया।",
  badBackup: "यह फ़ाइल सही बैकअप नहीं है।",
  dataNote: "डेटा केवल इस डिवाइस पर है। बैकअप फ़ाइल संभालकर रखें।",
  changeRole: "रोल बदलो",
  menu: "☰ मेनू",
  disclaimer:
    "इंसाफ़ जानकारी देता है, कानूनी सलाह नहीं। किसी भी असली मामले में योग्य वकील से सलाह ज़रूर लें।",
  civilian: "नागरिक",
  lawyer: "वकील",
  tagline:
    "अपनी कानूनी स्थिति समझो, संविधान और कानून सीखो — या अपनी पूरी वकालत एक जगह चलाओ।",
  civilianCard: "अपराधी कौन है विश्लेषण, कानून सीखना और आपका अपना AI सहायक।",
  lawyerCard: "केस, सुनवाई, दस्तावेज़ और AI टूल — सब एक डैशबोर्ड में।",
  noLogin: "कोई लॉगिन नहीं। आपका डेटा केवल आपके डिवाइस पर रहता है।",
  "sec_dashboard": "डैशबोर्ड",
  "sec_who-is-criminal": "अपराधी कौन है",
  "sec_law-search": "कानून खोज",
  "sec_assistant": "AI सहायक",
  "sec_case-tracker": "केस ट्रैकर",
  "sec_memory-bank": "मेमोरी बैंक",
  "sec_cases": "केस प्रबंधन",
  "sec_hearings": "सुनवाई और रिमाइंडर",
  "sec_vault": "दस्तावेज़ वॉल्ट",
  "sec_summarizer": "AI केस सारांश",
  "sec_recommender": "स्मार्ट धारा सुझाव",
  "sec_drafts": "ड्राफ्ट जनरेटर",
  "sec_analytics": "एनालिटिक्स",
};

const SCREEN: Record<string, Dict> = {
  en: SCREEN_EN, hinglish: SCREEN_HINGLISH, hi: SCREEN_HI,
  ...SCREEN_A, ...SCREEN_B, ...SCREEN_C, ...SCREEN_D,
};
const SHELL: Record<string, Dict> = { en, hinglish, hi, ...EXTRA };
export const STRINGS: Record<string, Dict> = Object.fromEntries(
  LANGUAGES.map((l) => [l.code, { ...SHELL[l.code], ...SCREEN[l.code] }])
);

export function translate(language: string, key: string): string {
  return STRINGS[language]?.[key] ?? SCREEN_EN[key] ?? en[key] ?? key;
}

export function languageInfo(code: string): Language {
  return LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
}
