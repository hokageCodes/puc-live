/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { getImageUrl } from '../../lib/getImageUrl';
import s from './PersonCard.module.css';

// Where to centre the crop, keyed by photo file. Same entry as the landing page.
const FOCUS = { xjjqbzupogv6t7geyi6i: '81% 50%' };

// The same notched card as the landing page's leadership section: the original
// photo, uncut and not enlarged, with the name set into a cut-out corner.
export default function PersonCard({ member, role }) {
  const photo = member.profilePhoto ? getImageUrl(member.profilePhoto) : null;
  const focus = photo ? FOCUS[photo.split('/').pop().split('.')[0]] : undefined;
  return (
    <Link href={`/people/${member._id}`} className={s.card}>
      <span className={s.photo}>
        {photo ? (
          <img src={photo} alt="" loading="lazy" style={{ objectPosition: focus }} />
        ) : (
          <span className={s.none}>No photo available</span>
        )}
      </span>
      <span className={s.tab}>
        <span className={s.name}>{member.firstName} {member.lastName}</span>
        <span className={s.role}>{role}</span>
        <span className={s.view}>View full profile <span aria-hidden="true">↗</span></span>
      </span>
    </Link>
  );
}
