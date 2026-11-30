'use client';

import { useEffect, useRef } from 'react';
import {
  HiOutlineAcademicCap,
  HiOutlineBadgeCheck,
  HiOutlineLightBulb,
  HiOutlineShieldCheck,
  HiOutlineUserGroup,
} from 'react-icons/hi';
import s from './icon.module.css';

// Same outline icon family as the navigation menu. Order matches VALUES.
const ICONS = [HiOutlineUserGroup, HiOutlineShieldCheck, HiOutlineAcademicCap, HiOutlineBadgeCheck, HiOutlineLightBulb];

// The line can be "drawn": parents set --draw from 0 to 1. Fully drawn by default.
export default function Icon({ index, className = '' }) {
  const ref = useRef(null);
  const Glyph = ICONS[index];
  useEffect(() => {
    ref.current.querySelectorAll('path, circle').forEach((n) => n.setAttribute('pathLength', '1'));
  }, []);
  return (
    <span ref={ref} className={`${s.icon} ${className}`} aria-hidden="true">
      <Glyph />
    </span>
  );
}
