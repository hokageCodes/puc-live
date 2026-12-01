'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { HiOutlinePhone } from 'react-icons/hi';
import s from './Locations.module.css';

const OFFICES = [
  {
    "city": "Lagos",
    "name": "Lagos, Nigeria",
    "address": "PUC Tower, Plot 999C, 7th floor, Danmole Street, P O Box 71605, Victoria Island, Lagos, Nigeria.",
    "phone": "234 (01) 2714842-5",
    "image": "/assets/img/Lagos.webp"
  },
  {
    "city": "Abuja",
    "name": "Abuja, Nigeria",
    "address": "Abia House Central Business District, Abuja, Nigeria.",
    "phone": "+234 (09) 623 2182",
    "image": "/assets/img/abuja.webp"
  },
  {
    "city": "Uyo",
    "name": "Uyo, Nigeria",
    "address": "1st Floor, Left Wing, APICO House, Abak Road, P. O. Box 2212, Uyo, Akwa Ibom State, Nigeria.",
    "phone": "+234 85 203690",
    "image": "/assets/img/uyo.webp"
  }
];

// --p runs from 0 (the band enters from below) to 1 (it leaves at the top). data-live
// is only set when motion is welcome, so otherwise every layer sits still.
function Band({ office, right }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0;
    const write = () => {
      frame = 0;
      if (!motion.matches) return;
      const box = el.getBoundingClientRect();
      const p = (window.innerHeight - box.top) / (window.innerHeight + box.height);
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(write);
    };
    const toggle = () => {
      el.toggleAttribute('data-live', motion.matches);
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
    <li ref={ref} className={s.band} data-right={right}>
      <div className={s.photo}>
        <Image src={office.image} alt={`Location at ${office.name}`} fill sizes="100vw" />
      </div>
      <span className={s.city} aria-hidden="true">{office.city}</span>
      <div className={s.card}>
        <h3>{office.name}</h3>
        <address>{office.address}</address>
        <p><HiOutlinePhone aria-hidden="true" /> {office.phone}</p>
      </div>
    </li>
  );
}

export default function Locations() {
  return (
    <div className={s.section}>
      <h2>Our Locations</h2>
      <ul>
        {OFFICES.map((o, i) => <Band key={o.city} office={o} right={i % 2 === 1} />)}
      </ul>
    </div>
  );
}
