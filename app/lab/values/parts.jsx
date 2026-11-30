import { ICONS } from './content';
import s from './parts.module.css';

export function Head() {
  return <h2 className={s.head}>OUR VALUES</h2>;
}

export function Icon({ index, className = '' }) {
  const Glyph = ICONS[index];
  return <Glyph className={`${s.icon} ${className}`} aria-hidden="true" />;
}
