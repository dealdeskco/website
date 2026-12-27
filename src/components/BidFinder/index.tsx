import React, {useState} from 'react';
import Translate, {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

/** The places Bid matching reads, as the app offers them (bids/sources.mjs in the application):
 *  SAM.gov and rebids are always on, the Texas ESBD starts on, the rest are a choice. Turning one
 *  on here brings in its sample match, as it does there. The matches all suit one company, an
 *  electrical contractor: ordinary trade work, not art, so any business can picture its own. */
const always = translate({id: 'finder.always', message: 'Always on'});
const SOURCES = [
  {id: 'sam', name: 'SAM.gov', on: true, lock: true, hint: translate({id: 'finder.sam', message: 'Federal contracts'}),
    match: translate({id: 'finder.sam.m', message: 'Courthouse lighting upgrade'}), days: 18},
  {id: 'rebid', name: translate({id: 'finder.rebid.name', message: 'Contracts up for rebid'}), on: true, lock: true, hint: translate({id: 'finder.rebid', message: 'Before they are posted'}),
    match: translate({id: 'finder.rebid.m', message: 'Federal building electrical maintenance'}), days: null},
  {id: 'esbd', name: 'Texas ESBD', on: true, lock: false, hint: translate({id: 'finder.esbd', message: 'Texas state bids'}),
    match: translate({id: 'finder.esbd.m', message: 'State office generator replacement'}), days: 24},
  {id: 'grants', name: 'Grants.gov', on: false, lock: false, hint: translate({id: 'finder.grants', message: 'Federal grants'}),
    match: translate({id: 'finder.grants.m', message: 'Rural energy savings grant'}), days: 41},
  {id: 'colosseum', name: 'GoColosseum', on: false, lock: false, hint: translate({id: 'finder.colosseum', message: 'Defense challenges'}),
    match: translate({id: 'finder.colosseum.m', message: 'Portable field power challenge'}), days: 12},
  {id: 'diu', name: 'Defense Innovation Unit', on: false, lock: false, hint: translate({id: 'finder.diu', message: 'Defense prototypes'}),
    match: translate({id: 'finder.diu.m', message: 'Backup power for remote bases'}), days: 30},
];

export default function BidFinder(): React.ReactElement {
  const [on, setOn] = useState<Record<string, boolean>>(() => Object.fromEntries(SOURCES.map((s) => [s.id, s.on])));
  const hits = SOURCES.filter((s) => on[s.id]);
  return (
    <div className={styles.demo}>
      <fieldset className={styles.sources}>
        <legend><Translate id="finder.where">Where should it look?</Translate></legend>
        {SOURCES.map((s) => (
          <label key={s.id} data-lock={s.lock}>
            <input type="checkbox" checked={on[s.id]} disabled={s.lock} onChange={(e) => setOn({...on, [s.id]: e.target.checked})} />
            <span><b>{s.name}</b><small>{s.lock ? `${s.hint}. ${always}.` : s.hint}</small></span>
          </label>
        ))}
      </fieldset>
      <div className={styles.mail} aria-live="polite">
        <div className={styles.mailTop}>
          <Translate id="doors.bid.title">New bids that fit your company</Translate>
        </div>
        <ul>
          {hits.map((s) => (
            <li key={s.id}>
              <b>{s.match}</b>
              <small>
                {s.name}{'. '}
                {s.days === null
                  ? translate({id: 'finder.ends', message: 'Current contract ends in June.'})
                  : translate({id: 'finder.due', message: 'Due in {n} days.'}, {n: String(s.days)})}
              </small>
            </li>
          ))}
        </ul>
      </div>
      <p className={styles.caption}><Translate id="finder.caption">A sample. These bids are made up; the places are real.</Translate></p>
    </div>
  );
}
