import Image from 'next/image';
import { HiOutlinePhone } from 'react-icons/hi';
import s from './parts.module.css';

export function Head() {
  return <h2 className={s.head}>Our Locations</h2>;
}

export function Details({ office, photo = true, title = true }) {
  return (
    <>
      {photo && (
        <span className={s.photo}>
          <Image src={office.image} alt={`Location at ${office.name}`} fill sizes="(min-width: 900px) 360px, 90vw" />
        </span>
      )}
      {title && <h3 className={s.name}>{office.name}</h3>}
      <address className={s.address}>{office.address}</address>
      <p className={s.phone}><HiOutlinePhone aria-hidden="true" /> {office.phone}</p>
    </>
  );
}
