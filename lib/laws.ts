// Sample UI data only. Real law dataset backend/DB ke saath aayega.
export interface Law {
  id: string;
  title: string;
  ipc?: string;
  article?: string;
  bns?: string;
  summary: string;
  explanation: string;
}

export const LAWS: Law[] = [
  {
    id: "art-21",
    title: "Right to Life and Personal Liberty",
    article: "Article 21",
    summary: "Kisi ki zindagi ya personal liberty kanoon ki sahi process ke bina nahi li ja sakti.",
    explanation:
      "Article 21 har insaan ko jeene ka aur personal liberty ka haq deta hai. Sarkar bhi ye haq sirf kanoon me di gayi sahi process se hi seemit kar sakti hai. Privacy, saaf hawa-pani aur izzat se jeena bhi courts ne isi article ke andar mana hai.",
  },
  {
    id: "art-19",
    title: "Freedom of Speech and Expression",
    article: "Article 19(1)(a)",
    summary: "Bolne aur apni baat rakhne ki azadi, kuch reasonable restrictions ke saath.",
    explanation:
      "Har citizen ko bolne, likhne aur apni raay rakhne ki azadi hai. Ye azadi absolute nahi hai — desh ki suraksha, public order aur dusro ki izzat (defamation) jaise karano par kanoon seema laga sakta hai.",
  },
  {
    id: "theft",
    title: "Theft (Chori)",
    ipc: "IPC 378",
    bns: "BNS 303",
    summary: "Bina ijazat kisi ki cheez le lena chori hai.",
    explanation:
      "Agar koi vyakti bina malik ki marzi ke uski movable property le leta hai, to ye chori kehlata hai. Naye Bharatiya Nyaya Sanhita (BNS) me ye Section 303 me hai, purane IPC me 378/379 me tha.",
  },
  {
    id: "cheating",
    title: "Cheating (Dhokhadhadi)",
    ipc: "IPC 420",
    bns: "BNS 318",
    summary: "Dhokha dekar paisa ya property lena cheating hai.",
    explanation:
      "Jhooth bolkar ya dhokha dekar kisi se paisa/property lena, ya koi kaam karwana jo wo warna na karta, cheating hai. IPC 420 ab BNS 318 ke roop me aaya hai.",
  },
  {
    id: "hurt",
    title: "Voluntarily Causing Hurt (Maar-peet)",
    ipc: "IPC 323",
    bns: "BNS 115",
    summary: "Jaan-bujhkar kisi ko chot pahuchana offence hai.",
    explanation:
      "Kisi ko jaan-bujhkar dard ya chot pahuchana kanoon me offence hai. Chot kitni gambhir hai, is par saza badhti hai. IPC 323 ka naya roop BNS 115 hai.",
  },
  {
    id: "art-14",
    title: "Right to Equality",
    article: "Article 14",
    summary: "Kanoon ke saamne sab barabar hain.",
    explanation:
      "Article 14 kehta hai ki rajya kisi ke saath bhed-bhav nahi karega aur sabko kanoon ki barabar suraksha milegi. Amir-garib, bada-chhota — kanoon ke saamne sab ek hain.",
  },
];
