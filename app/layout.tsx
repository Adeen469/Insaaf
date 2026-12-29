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
  metadataBase: new URL("https://insaafforjanta.vercel.app"),
  title: "Insaaf — Legal help for civilians, practice tools for lawyers",
  description:
    "Understand your legal situation, learn the Constitution and laws, and manage cases, hearings and documents in one place.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Insaaf — Legal help for civilians, practice tools for lawyers",
    description:
      "Understand your legal situation, learn the Constitution and laws, and manage cases, hearings and documents in one place.",
    url: "/",
    siteName: "Insaaf",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Insaaf" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Insaaf — Legal help for civilians, practice tools for lawyers",
    description:
      "Understand your legal situation, learn the Constitution and laws, and manage cases, hearings and documents in one place.",
    images: ["/og-image.png"],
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
