'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  HiOutlineLibrary,
  HiOutlineLightningBolt,
  HiOutlineScale,
  HiOutlineStatusOnline,
  HiOutlineTrendingUp,
  HiOutlineTruck,
} from 'react-icons/hi';
import { AREAS } from './content';
import { All, Head, href } from './parts';
import { useProgress } from './useProgress';
import s from './emblems.module.css';

const ICONS = [HiOutlineScale, HiOutlineTruck, HiOutlineLibrary, HiOutlineTrendingUp, HiOutlineStatusOnline, HiOutlineLightningBolt];

export default function Emblems() {
  const stage = useRef(null);
  useProgress(stage, { mode: 'enter' });
  useEffect(() => {
    stage.current.querySelectorAll('svg path').forEach((n) => n.setAttribute('pathLength', '1'));
  }, []);

  return (
    <section ref={stage} className={s.section}>
      <Head />
      <ul className={s.grid}>
        {AREAS.map((a, i) => {
          const Icon = ICONS[i];
          return (
            <li key={a.id} style={{ '--i': i }}>
              <Link href={href(a)}>
                <Icon aria-hidden="true" />
                <span>{a.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <All />
    </section>
  );
}
