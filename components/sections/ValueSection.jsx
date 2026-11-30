'use client';

import { useEffect, useRef } from 'react';
import {
  HiOutlineAcademicCap,
  HiOutlineBadgeCheck,
  HiOutlineLightBulb,
  HiOutlineShieldCheck,
  HiOutlineUserGroup,
} from 'react-icons/hi';
import s from './ValueSection.module.css';

// Icons come from the same outline family as the navigation menu.
const ICONS = [HiOutlineUserGroup, HiOutlineShieldCheck, HiOutlineAcademicCap, HiOutlineBadgeCheck, HiOutlineLightBulb];

const VALUES = [
  { title: 'TEAMWORK', description: 'Fostering collaboration, mutual respect, and shared success within our dynamic and innovative law firm.' },
  { title: 'INTEGRITY', description: 'Integrity is fundamental. It guides our ethical conduct, actions, and commitment to transparency within our law firm.' },
  { title: 'MASTERY', description: 'Mastery is paramount, driving our pursuit of excellence, continuous learning, and expertise in delivering exceptional legal services and counsel.' },
  { title: 'EXCELLENCE', description: 'Excellence defines us, inspiring our relentless pursuit of quality, innovation, and client satisfaction in every aspect of our practice.' },
  { title: 'ENTREPRENEURIAL ORIENTATION', description: 'By embracing entrepreneurial spirit, we foster a culture of innovation, risk-taking, and initiative, empowering our team to pioneer new solutions and drive transformative change in the legal industry.' },
];

const clamp = (n) => Math.min(1, Math.max(0, n));

function Row({ value, index }) {
  const ref = useRef(null);
  const Icon = ICONS[index];

  // Writes how far the row has risen into view as --p (0 to 1) without re-rendering.
  // data-live is only set when motion is welcome, so otherwise everything is in place.
  useEffect(() => {
    const el = ref.current;
    // Lets CSS "draw" each stroke with a dash offset between 1 and 0.
    el.querySelectorAll('svg path').forEach((n) => n.setAttribute('pathLength', '1'));

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0;
    const write = () => {
      frame = 0;
      if (!motion.matches) return;
      const vh = window.innerHeight;
      el.style.setProperty('--p', clamp((vh - el.getBoundingClientRect().top) / (vh * 0.7)).toFixed(4));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(write);
    };
    const toggle = () => {
      el.toggleAttribute('data-live', motion.matches);
      if (!motion.matches) el.style.removeProperty('--p');
      write();
    };

    toggle();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    motion.addEventListener('change', toggle);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      motion.removeEventListener('change', toggle);
    };
  }, []);

  return (
    <li ref={ref} className={s.row} style={{ '--from': index % 2 ? 1 : -1 }} data-side={index % 2 ? 'right' : 'left'}>
      <div className={s.words}>
        <h3>{value.title}</h3>
        <p>{value.description}</p>
      </div>
      <span className={s.art} aria-hidden="true">
        <Icon />
      </span>
    </li>
  );
}

export default function ValuesSection() {
  return (
    <section className={s.section} aria-labelledby="values-title">
      <h2 id="values-title" className={s.title}>OUR VALUES</h2>
      <ul>
        {VALUES.map((v, i) => <Row key={v.title} index={i} value={v} />)}
      </ul>
    </section>
  );
}
