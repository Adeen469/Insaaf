// Device-local data layer. No auth, no server: personal data never leaves this device.
// Backup = export/import of this exact shape.
export type Role = "civilian" | "lawyer";

export interface InsaafData {
  version: 1;
  role: Role | null;
  language: string;
  translateAiHistory: boolean;
  savedItems: unknown[];
  chats: unknown[];
  reports: unknown[];
  civilianCases: unknown[];
  cases: unknown[];
  hearings: unknown[];
  documents: unknown[];
  drafts: unknown[];
  profile: { name: string; email: string } | null;
}

const KEY = "insaaf-data-v1";

export const emptyData: InsaafData = {
  version: 1,
  role: null,
  language: "hinglish",
  translateAiHistory: false,
  savedItems: [],
  chats: [],
  reports: [],
  civilianCases: [],
  cases: [],
  hearings: [],
  documents: [],
  drafts: [],
  profile: null,
};

export function loadData(): InsaafData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...emptyData };
    const parsed = JSON.parse(raw);
    if (parsed?.version !== 1) return { ...emptyData };
    return { ...emptyData, ...parsed };
  } catch {
    return { ...emptyData };
  }
}

export function saveData(data: InsaafData) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function exportBackup() {
  const blob = new Blob([JSON.stringify(loadData(), null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `insaaf-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export async function importBackup(file: File): Promise<boolean> {
  try {
    const parsed = JSON.parse(await file.text());
    if (parsed?.version !== 1) return false;
    saveData({ ...emptyData, ...parsed });
    return true;
  } catch {
    return false;
  }
}
