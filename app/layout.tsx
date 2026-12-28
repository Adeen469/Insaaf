import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import LanguageProvider from "@/components/Language";

// Leader (Adeen Experi) ke AI Studio design ka type system: Cormorant Garamond + Manrope.
// next/font fonts ko self-host karta hai, CSP tight rehti hai.
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
});
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Insaaf — Legal help for civilians, practice tools for lawyers",
  description:
    "Understand your legal situation, learn the Constitution and laws, and manage cases, hearings and documents in one place.",
  openGraph: {
    title: "Insaaf — Legal help for civilians, practice tools for lawyers",
    description:
      "Understand your legal situation, learn the Constitution and laws, and manage cases, hearings and documents in one place.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Insaaf — Legal help for civilians, practice tools for lawyers",
    description:
      "Understand your legal situation, learn the Constitution and laws, and manage cases, hearings and documents in one place.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi-Latn" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
