'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import s from './pager.module.css';

export const PAGE_SIZE = 6;

// Page numbers with gaps ("1 … 4 5 6 … 12") so the pager stays short however many pages there are.
const windowOf = (page, pages) => {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i);
  const set = new Set([0, pages - 1, page, page - 1, page + 1]);
  const list = [...set].filter((n) => n >= 0 && n < pages).sort((a, b) => a - b);
  const out = [];
  list.forEach((n, i) => { if (i && n - list[i - 1] > 1) out.push('gap'); out.push(n); });
  return out;
};

export default function Pager({ page, total, onPage }) {
  const pages = Math.ceil(total / PAGE_SIZE);
  if (pages <= 1) return null;
  const from = page * PAGE_SIZE + 1;
  const to = Math.min((page + 1) * PAGE_SIZE, total);
  return (
    <nav className={s.pager} aria-label="Pagination">
      <p className={s.range} aria-live="polite">Showing {from}–{to} of {total}</p>
      <div className={s.controls}>
        <button type="button" onClick={() => onPage(page - 1)} disabled={page === 0} aria-label="Previous page"><ChevronLeft aria-hidden="true" /> <span>Previous</span></button>
        <ol>
          {windowOf(page, pages).map((n, i) => (
            <li key={n === 'gap' ? `g${i}` : n}>
              {n === 'gap' ? <span className={s.gap} aria-hidden="true">…</span> : (
                <button type="button" onClick={() => onPage(n)} aria-label={`Page ${n + 1}`} aria-current={n === page ? 'page' : undefined}>{n + 1}</button>
              )}
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => onPage(page + 1)} disabled={page === pages - 1} aria-label="Next page"><span>Next</span> <ChevronRight aria-hidden="true" /></button>
      </div>
    </nav>
  );
}
