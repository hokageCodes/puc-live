import s from './PeopleHero.module.css';

const TITLE = 'Our People';
const BODY =
  'Meet the exceptional legal minds who drive our success. Our team combines decades of experience with innovative thinking to deliver outstanding results for our clients.';

// The title is drawn as an outline, then filled in. Without animation it simply shows.
export default function PeopleHero() {
  return (
    <div className={s.section}>
      <h1 className={s.sr}>{TITLE}</h1>
      <svg viewBox="0 0 1000 230" aria-hidden="true">
        <text x="500" y="178" textAnchor="middle" textLength="940" lengthAdjust="spacingAndGlyphs">
          {TITLE}
        </text>
      </svg>
      <p>{BODY}</p>
    </div>
  );
}
