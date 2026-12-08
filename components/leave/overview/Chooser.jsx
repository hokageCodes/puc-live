'use client';

import { useEffect, useState } from 'react';
import Bento from './Bento';
import Mood from './Mood';

const OPTIONS = [
  { name: 'Cards', View: Bento },
  { name: 'Mood board', View: Mood },
];
const KEY = 'puc-leave-overview-pick';

// Preview only: choose the layout with the strip (development builds), or ?form=1..2.
export default function Chooser({ d }) {
  const [n, setN] = useState(2);
  useEffect(() => {
    const url = Number(new URLSearchParams(window.location.search).get('form'));
    const saved = Number(window.localStorage.getItem(KEY));
    setN(url >= 1 && url <= OPTIONS.length ? url : saved >= 1 && saved <= OPTIONS.length ? saved : 2);
  }, []);
  const choose = (i) => { setN(i); window.localStorage.setItem(KEY, String(i)); };
  const { View } = OPTIONS[n - 1];
  return (
    <>
      {process.env.NODE_ENV !== 'production' && (
        <div role="group" aria-label="Overview preview options" style={{ position: 'fixed', bottom: 14, left: '50%', translate: '-50% 0', zIndex: 60, display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', padding: '6px 10px', borderRadius: 999, background: '#01271d', color: '#fff', fontSize: 13, maxWidth: '96vw' }}>
          <strong style={{ padding: '4px 6px', fontWeight: 400 }}>Preview · Overview</strong>
          {OPTIONS.map((o, i) => (
            <button key={o.name} type="button" aria-pressed={i + 1 === n} onClick={() => choose(i + 1)} style={{ padding: '4px 10px', borderRadius: 999, background: i + 1 === n ? '#fff' : 'transparent', color: i + 1 === n ? '#01271d' : '#fff', cursor: 'pointer' }}>{i + 1}. {o.name}</button>
          ))}
        </div>
      )}
      <View key={n} d={d} />
    </>
  );
}
