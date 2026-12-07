'use client';

import { Checking, Copyright, Email, Help, Intro, Links, Password, Problem, Submit, Title, Welcome } from './parts';
import s from './login.module.css';

// The portal's name and welcome above one raised sign-in card, with help and copyright below.
export default function Horizon({ f }) {
  return (
    <main className={`${s.page} ${s.horizon}`}>
      <header className={s.hHead}>
        <Title as="h1" className={s.hTitle} />
        <Intro className={s.sub} />
      </header>
      <form className={s.hCard} onSubmit={f.onSubmit}>
        <Welcome className={s.h} />
        <Checking f={f} />
        <Problem f={f} />
        <Email f={f} />
        <Password f={f} />
        <Submit f={f} />
        <Links className={s.links} />
      </form>
      <footer className={s.hFoot}>
        <Help className={s.help} />
        <Copyright className={s.copy} />
      </footer>
    </main>
  );
}
