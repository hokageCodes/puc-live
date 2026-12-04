'use client';

import { useEffect, useRef, useState } from 'react';
import s from './TopicFilter.module.css';

// A searchable topic dropdown. Choosing a topic filters the list in place.
export default function TopicFilter({ topics, total, value, onChange }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const root = useRef(null);
  const trigger = useRef(null);
  const search = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    search.current?.focus();
    const outside = (e) => { if (!root.current?.contains(e.target)) setOpen(false); };
    const escape = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  const shown = topics.filter((t) => t.name.toLowerCase().includes(query.trim().toLowerCase()));
  const pick = (name) => {
    onChange(name);
    setOpen(false);
    setQuery('');
    trigger.current?.focus();
  };

  return (
    <div ref={root} className={s.root}>
      <button
        ref={trigger}
        type="button"
        className={s.trigger}
        aria-expanded={open}
        aria-controls="topic-panel"
        onClick={() => setOpen((o) => !o)}
      >
        <span>Topic</span>
        <strong>{value || 'All topics'}</strong>
        <i aria-hidden="true" />
      </button>

      {value && (
        <button type="button" className={s.clear} onClick={() => onChange('')}>
          Clear <span aria-hidden="true">×</span>
        </button>
      )}

      {open && (
        <div id="topic-panel" className={s.panel}>
          <input
            ref={search}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics"
            aria-label="Search topics"
          />
          <ul>
            <li>
              <button type="button" aria-pressed={!value} onClick={() => pick('')}>
                <span>All topics</span><em>{total}</em>
              </button>
            </li>
            {shown.map((t) => (
              <li key={t.name}>
                <button type="button" aria-pressed={value === t.name} onClick={() => pick(t.name)}>
                  <span>{t.name}</span><em>{t.count}</em>
                </button>
              </li>
            ))}
            {shown.length === 0 && <li className={s.none}>No topics match</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
