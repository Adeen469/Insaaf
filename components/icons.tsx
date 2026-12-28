// Halke stroke icons (Lucide style), koi emoji nahi.
const PATHS: Record<string, React.ReactNode> = {
  scale: (
    <>
      <path d="M12 3v18" /><path d="M8 21h8" /><path d="M12 6H5m7 0h7" />
      <path d="M5 6l-2.5 6a3.5 3.5 0 0 0 5 0L5 6Z" />
      <path d="M19 6l-2.5 6a3.5 3.5 0 0 0 5 0L19 6Z" />
      <circle cx="12" cy="4" r="1" />
    </>
  ),
  dashboard: (<><rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /></>),
  search: (<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></>),
  book: (<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 0 4 4.5v15Z" /><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" /></>),
  message: (<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1.1L3 20l1.1-5.3A8.5 8.5 0 1 1 21 11.5Z" />),
  clipboard: (<><rect x="5" y="4" width="14" height="18" rx="2" /><path d="M9 4a3 3 0 0 1 6 0" /><path d="M9 12h6M9 16h4" /></>),
  archive: (<><rect x="3" y="4" width="18" height="5" rx="1" /><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9" /><path d="M10 13h4" /></>),
  briefcase: (<><rect x="3" y="8" width="18" height="12" rx="2" /><path d="M9 8V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v2" /><path d="M3 13h18" /></>),
  calendar: (<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>),
  folder: (<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />),
  file: (<><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5" /><path d="M9 13h6M9 17h4" /></>),
  sparkles: (<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />),
  pen: (<><path d="M17 3a2.8 2.8 0 1 1 4 4L8 20l-5 1 1-5L17 3Z" /></>),
  chart: (<><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>),
  arrow: (<><path d="M5 12h14M13 6l6 6-6 6" /></>),
  shield: (<><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>),
  users: (<><circle cx="9" cy="8" r="3.5" /><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5" /><path d="M16 5.5a3.5 3.5 0 0 1 0 5.8M18.5 15.3c1.6.7 2.5 2.2 2.5 4.7" /></>),
};

export const SECTION_ICONS: Record<string, string> = {
  dashboard: "dashboard",
  "who-is-criminal": "search",
  "law-search": "book",
  assistant: "message",
  "case-tracker": "clipboard",
  "memory-bank": "archive",
  cases: "briefcase",
  hearings: "calendar",
  vault: "folder",
  summarizer: "file",
  recommender: "sparkles",
  drafts: "pen",
  analytics: "chart",
};

export default function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {PATHS[name] ?? PATHS.scale}
    </svg>
  );
}
