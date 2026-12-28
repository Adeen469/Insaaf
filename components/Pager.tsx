"use client";

// Simple paging: Prev, page numbers, Next. Total 1 page ho to kuch nahi dikhta.
export default function Pager({
  page,
  totalPages,
  onPage,
}: {
  page: number;
  totalPages: number;
  onPage: (p: number) => void;
}) {
  if (totalPages <= 1) return null;
  return (
    <nav className="pager" aria-label="Pagination">
      <button className="pager-btn" disabled={page <= 1} onClick={() => onPage(page - 1)}>
        ‹
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          className={`pager-btn${n === page ? " active" : ""}`}
          aria-current={n === page ? "page" : undefined}
          onClick={() => onPage(n)}
        >
          {n}
        </button>
      ))}
      <button className="pager-btn" disabled={page >= totalPages} onClick={() => onPage(page + 1)}>
        ›
      </button>
    </nav>
  );
}

export function pageSlice<T>(items: T[], page: number, perPage: number): T[] {
  const p = Math.min(Math.max(page, 1), Math.max(1, Math.ceil(items.length / perPage)));
  return items.slice((p - 1) * perPage, p * perPage);
}
