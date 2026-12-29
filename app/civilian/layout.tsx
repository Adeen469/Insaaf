import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insaaf for Civilians — Understand Your Legal Situation and Rights",
  description:
    "Understand your legal situation and rights, learn the Constitution and laws, search sections, track your case and get AI help in your language.",
  alternates: { canonical: "/civilian" },
  openGraph: {
    title: "Insaaf for Civilians — Understand Your Legal Situation and Rights",
    description:
      "Understand your legal situation and rights, learn the Constitution and laws, search sections, track your case and get AI help in your language.",
    url: "/civilian",
    siteName: "Insaaf",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Insaaf" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Insaaf for Civilians — Understand Your Legal Situation and Rights",
    description:
      "Understand your legal situation and rights, learn the Constitution and laws, search sections, track your case and get AI help in your language.",
    images: ["/og-image.png"],
  },
};

export default function CivilianLayout({ children }: { children: React.ReactNode }) {
  return children;
}
