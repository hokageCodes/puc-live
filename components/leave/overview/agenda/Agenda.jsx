'use client';

import { Actions, Bar, Key, Leaf, NoBalances, Strip, UpList, hello } from './shared';
import s from './agenda.module.css';

const Eyebrow = ({ children }) => <p className={s.eyebrow}>{children}</p>;
const Paper = ({ children }) => <section className={s.paper}>{children}</section>;

// The leave overview, read top to bottom in one narrow column: welcome, balances as a table, then what is coming up.
export default function Agenda({ d }) {
  return (
    <div className={`${s.stage} ${s.col}`}>
      <header className={s.agendaHead}>
        <Leaf size={84} />
        <div className={s.grow}>
          <Eyebrow>Leave Portal</Eyebrow>
          <h1 className={s.h1}>{hello(d)}</h1>
          <p className={s.lede}>Your balances and upcoming leave at a glance.</p>
        </div>
      </header>
      <Actions d={d} />
      <Paper>
        <Eyebrow>Leave balances</Eyebrow>
        {d.balances.length === 0 ? <NoBalances /> : (
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Type</th><th scope="col">Allowance</th><th scope="col">Used</th><th scope="col">Booked</th><th scope="col">Left</th>
                <th scope="col"><span className={s.sr}>Share used</span></th>
              </tr>
            </thead>
            <tbody>
              {d.balances.map((b) => (
                <tr key={b.key}>
                  <th scope="row">{b.label}</th><td>{b.total}</td><td>{b.used}</td><td>{b.upcoming}</td><td><b>{b.remaining}</b></td>
                  <td className={s.cellBar}><Bar b={b} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <Key />
      </Paper>
      <Paper>
        <Eyebrow>Coming up</Eyebrow>
        <UpList d={d} />
        <div className={s.rule}><Strip d={d} /><p className={s.fine}>Today to 30 days from now. Filled days are booked.</p></div>
      </Paper>
    </div>
  );
}
