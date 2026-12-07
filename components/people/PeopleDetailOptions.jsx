'use client';

import { useState } from 'react';
import Link from 'next/link';
import s from './PeopleDetailOptions.module.css';

const OPTIONS = [
  { name: 'Editorial', note: '01' },
  { name: 'Classic', note: '02' },
  { name: 'Statement', note: '03' },
  { name: 'Directory', note: '04' },
  { name: 'Minimal', note: '05' },
];

function initials(staff) {
  return `${staff.firstName?.[0] || ''}${staff.lastName?.[0] || ''}`.toUpperCase() || '?';
}

function ProfileImage({ staff, imageUrl, className = '' }) {
  return imageUrl ? (
    <img className={`${s.portrait} ${className}`} src={imageUrl} alt={`${staff.firstName} ${staff.lastName}`} />
  ) : (
    <div className={`${s.portraitFallback} ${className}`} aria-label={`No photo available for ${staff.firstName} ${staff.lastName}`}>
      {initials(staff)}
    </div>
  );
}

function ContactDetails({ staff, compact = false }) {
  return (
    <div className={`${s.contactDetails} ${compact ? s.contactCompact : ''}`}>
      {staff.email && <a href={`mailto:${staff.email}`}><span aria-hidden="true">↗</span>{staff.email}</a>}
      {staff.phoneNumber && <a href={`tel:${String(staff.phoneNumber).replace(/[^\d+]/g, '')}`}><span aria-hidden="true">⌕</span>{staff.phoneNumber}</a>}
      {staff.officeLocation && <p><span aria-hidden="true">⌖</span>{staff.officeLocation}</p>}
    </div>
  );
}

function PracticeAreas({ areas, compact = false }) {
  if (!areas.length) return null;
  return (
    <section className={`${s.areas} ${compact ? s.areasCompact : ''}`} aria-labelledby="practice-heading">
      <h2 id="practice-heading">Practice areas</h2>
      <ul>{areas.map((area) => <li key={area}>{area}</li>)}</ul>
    </section>
  );
}

function Biography({ bio, compact = false }) {
  return (
    <section className={`${s.biography} ${compact ? s.biographyCompact : ''}`} aria-labelledby="biography-heading">
      <div className={s.sectionHeading}>
        <p>Profile</p>
        <h2 id="biography-heading">Biography</h2>
      </div>
      {bio?.trim() ? bio.split(/\n\s*\n/).map((paragraph, i) => (
        <p key={i}>{paragraph.trim().split(/\r?\n/).join(' ')}</p>
      )) : <p>Biography coming soon.</p>}
    </section>
  );
}

export default function PeopleDetailOptions({ staff, imageUrl, practiceAreas }) {
  const [option, setOption] = useState(0);
  const fullName = `${staff.firstName} ${staff.lastName || ''}`.trim();
  const department = staff.department?.name || staff.team?.name;

  return (
    <div className={`${s.page} ${s[`variant${option + 1}`]}`}>
      <div className={s.previewBar}>
        <div className={s.previewCopy}>
          <span>Design preview</span>
          <p>Choose a direction for the staff profile</p>
        </div>
        <div className={s.optionList} role="group" aria-label="Staff profile design options">
          {OPTIONS.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={option === index}
              aria-label={`Option ${item.note}: ${item.name}${option === index ? ', selected' : ''}`}
              onClick={() => setOption(index)}
            >
              <span>{item.note}</span>{item.name}
            </button>
          ))}
        </div>
      </div>

      <div className={s.canvas}>
        <Link href="/people" className={s.back}><span aria-hidden="true">←</span> All people</Link>

        {option === 0 && (
          <>
            <header className={s.editorialHero}>
              <div className={s.editorialImage}><ProfileImage staff={staff} imageUrl={imageUrl} /></div>
              <div className={s.editorialIdentity}>
                <p className={s.kicker}>{department || 'Paul Usoro & Co.'}</p>
                <h1>{fullName}</h1>
                <p className={s.position}>{staff.position || 'Team member'}</p>
                <div className={s.rule} />
                <ContactDetails staff={staff} />
              </div>
            </header>
            <div className={s.editorialLower}><Biography bio={staff.bio} /><aside><PracticeAreas areas={practiceAreas} /></aside></div>
          </>
        )}

        {option === 1 && (
          <div className={s.classicLayout}>
            <header className={s.classicCard}>
              <ProfileImage staff={staff} imageUrl={imageUrl} />
              <p className={s.kicker}>{department || 'Our people'}</p>
              <h1>{fullName}</h1>
              <p className={s.position}>{staff.position || 'Team member'}</p>
              <ContactDetails staff={staff} />
            </header>
            <div className={s.classicContent}><Biography bio={staff.bio} /><PracticeAreas areas={practiceAreas} /></div>
          </div>
        )}

        {option === 2 && (
          <>
            <header className={s.statementHero}>
              <div className={s.statementText}>
                <p className={s.kicker}>The people behind the practice</p>
                <h1>{fullName}</h1>
                <p className={s.position}>{staff.position || 'Team member'}</p>
                <ContactDetails staff={staff} />
              </div>
              <ProfileImage staff={staff} imageUrl={imageUrl} />
              <span className={s.statementIndex} aria-hidden="true">PUC / PEOPLE</span>
            </header>
            <div className={s.statementLower}><Biography bio={staff.bio} /><PracticeAreas areas={practiceAreas} /></div>
          </>
        )}

        {option === 3 && (
          <div className={s.directoryLayout}>
            <aside className={s.directoryAside}>
              <ProfileImage staff={staff} imageUrl={imageUrl} />
              <p className={s.kicker}>PUC / PEOPLE</p>
              <h1>{fullName}</h1>
              <p className={s.position}>{staff.position || 'Team member'}</p>
              <ContactDetails staff={staff} compact />
              <PracticeAreas areas={practiceAreas} compact />
            </aside>
            <div className={s.directoryContent}><Biography bio={staff.bio} /></div>
          </div>
        )}

        {option === 4 && (
          <div className={s.minimalLayout}>
            <header className={s.minimalHeader}>
              <div><p className={s.kicker}>{department || 'Paul Usoro & Co.'}</p><h1>{fullName}</h1><p className={s.position}>{staff.position || 'Team member'}</p></div>
              <ProfileImage staff={staff} imageUrl={imageUrl} />
            </header>
            <div className={s.minimalGrid}>
              <Biography bio={staff.bio} compact />
              <aside><ContactDetails staff={staff} /><PracticeAreas areas={practiceAreas} compact /></aside>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
