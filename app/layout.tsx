import type { Metadata } from "next";
import "./globals.css";
import LanguageProvider from "@/components/Language";

export const metadata: Metadata = {
  title: "Insaaf — Legal help for civilians, practice tools for lawyers",
  description:
    "Understand your legal situation, learn the Constitution and laws, and manage cases, hearings and documents in one place.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi-Latn">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
