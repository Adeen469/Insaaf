// Naye rules / kanoon badlav feed — dono users (Civilian + Lawyer) ko yahi
// feed dikhta hai. Naya rule aaye to yahan ek entry add karo, dono side
// apne aap pahunch jayega. Har entry ke saath source likhna lazmi hai.
export interface RuleUpdate {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  summary: string;
  who: "civilian" | "lawyer" | "both";
  source: string;
}

export const RULE_UPDATES: RuleUpdate[] = [
  {
    id: "bns-2024",
    date: "2024-07-01",
    title: "BNS, BNSS, BSA lagu — IPC/CrPC/Evidence Act badal gaye",
    summary:
      "1 July 2024 se Bharatiya Nyaya Sanhita (BNS), Bharatiya Nagarik Suraksha Sanhita (BNSS) aur Bharatiya Sakshya Adhiniyam (BSA) lagu hain. Purane IPC sections ke naye BNS number check karke hi FIR/complaint likhein.",
    who: "both",
    source: "Ministry of Home Affairs, Govt of India",
  },
  {
    id: "zero-fir",
    date: "2024-07-01",
    title: "Zero FIR — kisi bhi thane me FIR darj ho sakti hai",
    summary:
      "BNSS ke tahat aap kisi bhi police station me FIR darj kara sakte hain, chahe ghatna dusri jagah hui ho. Thana mana nahi kar sakta; FIR sambandhit thane ko bheji jayegi.",
    who: "civilian",
    source: "BNSS 2023, Section 173",
  },
  {
    id: "e-fir",
    date: "2024-07-01",
    title: "E-FIR aur electronic complaint",
    summary:
      "BNSS me electronic tareeke se bhi jankari di ja sakti hai. Kuch rajyon me online FIR portal hai — apne rajya police ki website check karein.",
    who: "civilian",
    source: "BNSS 2023, Section 173",
  },
  {
    id: "arrest-rights",
    date: "2024-07-01",
    title: "Girftari par haq — parivar ko khabar, vakil se baat",
    summary:
      "Girftar vyakti ko apne parivar/dost ko khabar karne aur vakil se salah lene ka haq hai. 24 ghante ke andar magistrate ke samne pesh karna lazmi hai (Article 22).",
    who: "both",
    source: "Constitution Article 22; BNSS 2023",
  },
  {
    id: "dpdp-2023",
    date: "2023-08-11",
    title: "DPDP Act — aapka personal data, aapka haq",
    summary:
      "Digital Personal Data Protection Act 2023 ke tahat company aapka data sirf aapki marzi se aur usi kaam ke liye use kar sakti hai jiske liye diya gaya tha. Data mitane ki maang bhi kar sakte hain.",
    who: "both",
    source: "DPDP Act 2023, MeitY",
  },
  {
    id: "consumer-ecom",
    date: "2020-07-20",
    title: "Online kharidari par bhi Consumer Protection",
    summary:
      "Consumer Protection Act 2019 online shopping par bhi lagu hai. Kharab product ya galat dawa (misleading ad) par consumer commission me shikayat ho sakti hai, e-Daakhil portal se online bhi.",
    who: "civilian",
    source: "Consumer Protection Act 2019",
  },
  {
    id: "cheque-bounce",
    date: "2018-09-01",
    title: "Cheque bounce — 30 din me notice lazmi",
    summary:
      "Cheque bounce hone par bank memo milne ke 30 din ke andar legal notice bhejna hota hai, warna NI Act Section 138 ka case kamzor pad jata hai. Notice ki copy aur postal receipt sambhal kar rakhein.",
    who: "both",
    source: "Negotiable Instruments Act, Section 138",
  },
  {
    id: "limitation",
    date: "2024-01-01",
    title: "Har case ki time-limit hoti hai (Limitation)",
    summary:
      "Paisa vasuli, sampatti, appeal — har mamle ki kanooni samay-seema hoti hai. Der karne se haq khatam ho sakta hai. Mamla purana ho to pehle limitation check karein.",
    who: "lawyer",
    source: "Limitation Act 1963",
  },
];

// Roz ka ek haq — date ke hisaab se rotate hota hai.
export const DAILY_RIGHTS: { title: string; text: string; ref: string }[] = [
  { title: "Police bina warrant ghar me nahi ghus sakti", text: "Aam taur par ghar ki talashi ke liye warrant chahiye. Bina warrant aaye to shanti se warrant maango aur naam/badge number note karo.", ref: "BNSS 2023" },
  { title: "Girftari ki wajah jaanna aapka haq hai", text: "Police ko girftari ki wajah batani hogi aur parivar ko khabar karne dena hoga.", ref: "Article 22" },
  { title: "Zero FIR kisi bhi thane me", text: "Ghatna kahin bhi hui ho, najdeeki thana FIR lene se mana nahi kar sakta.", ref: "BNSS Section 173" },
  { title: "Muft kanooni madad ka haq", text: "Paise na ho to DLSA (District Legal Services Authority) se muft vakil mil sakta hai.", ref: "Article 39A" },
  { title: "Bolne ki azadi", text: "Aapko apni baat kehne ka haq hai, kanoon ki seema ke andar.", ref: "Article 19(1)(a)" },
  { title: "Barabari ka haq", text: "Kanoon ke samne sab barabar hain — jaat, dharm, ling ke aadhar par bhedbhav nahi ho sakta.", ref: "Article 14" },
  { title: "Jeevan aur azadi ka haq", text: "Bina kanooni prakriya ke kisi ki jaan ya azadi nahi li ja sakti.", ref: "Article 21" },
  { title: "Online thagi par 1930 par call karo", text: "Cyber fraud ho to turant 1930 helpline aur cybercrime.gov.in par shikayat karo — jaldi report se paisa ruk sakta hai.", ref: "I4C, MHA" },
  { title: "Mahila ki girftari suryast ke baad aam taur par nahi", text: "Khaas halat aur magistrate ki ijazat ke bina raat me mahila ki girftari par rok hai.", ref: "BNSS 2023" },
  { title: "Cheque bounce par 30 din me notice", text: "Bank memo ke 30 din ke andar legal notice bhejna lazmi hai.", ref: "NI Act Section 138" },
  { title: "Consumer shikayat online bhi", text: "e-Daakhil portal se ghar baithe consumer case darj ho sakta hai.", ref: "Consumer Protection Act 2019" },
  { title: "RTI se sarkari jankari maango", text: "Sarkari daftar se jankari maangna aapka haq hai, jawab aam taur par 30 din me milna chahiye.", ref: "RTI Act 2005" },
  { title: "Majdoor ka haq — samay par tankhwah", text: "Kaam ke badle tay samay par mazdoori milna kanooni haq hai.", ref: "Payment of Wages Act" },
  { title: "Baccho ki muft shiksha", text: "6 se 14 saal ke baccho ko muft aur lazmi shiksha ka haq hai.", ref: "Article 21A" },
];

export function dailyRight(date = new Date()) {
  const day = Math.floor(date.getTime() / 86400000);
  return DAILY_RIGHTS[day % DAILY_RIGHTS.length];
}
