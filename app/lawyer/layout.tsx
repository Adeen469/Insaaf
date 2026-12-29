import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insaaf for Lawyers — Case Management, Hearings and Drafts",
  description:
    "Manage cases and hearings, keep a document vault, summarize case files, find the right sections and generate legal drafts in one place.",
  alternates: { canonical: "/lawyer" },
  openGraph: {
    title: "Insaaf for Lawyers — Case Management, Hearings and Drafts",
    description:
      "Manage cases and hearings, keep a document vault, summarize case files, find the right sections and generate legal drafts in one place.",
    url: "/lawyer",
    siteName: "Insaaf",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Insaaf" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Insaaf for Lawyers — Case Management, Hearings and Drafts",
    description:
      "Manage cases and hearings, keep a document vault, summarize case files, find the right sections and generate legal drafts in one place.",
    images: ["/og-image.png"],
  },
};

export default function LawyerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
