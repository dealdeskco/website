import React, {useState} from 'react';
import Translate, {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

/** The reminder schedule is the app's own (reminders.mjs STEPS): 14, 7, 3 and 1 day before, and the
 *  morning it is due. The answers done by each day are an example. */
const TOTAL = 20;
const DAYS = [
  {d: 14, done: 4}, {d: 7, done: 11}, {d: 3, done: 17}, {d: 1, done: 19}, {d: 0, done: 20},
];

export default function DeadlineTracker(): React.ReactElement {
  const [at, setAt] = useState(1);
  const {d, done} = DAYS[at];
  const left = TOTAL - done;
  const label = (n: number) =>
    n === 0 ? translate({id: 'due.today', message: 'Due day'})
    : n === 1 ? translate({id: 'due.one', message: '1 day'})
    : translate({id: 'due.n', message: '{n} days'}, {n: String(n)});
  const subject =
    d === 0 ? translate({id: 'due.subject.today', message: 'City hall building maintenance is due today'})
    : d === 1 ? translate({id: 'due.subject.one', message: 'City hall building maintenance is due tomorrow'})
    : translate({id: 'due.subject.n', message: 'City hall building maintenance is due in {n} days'}, {n: String(d)});
  const body =
    left === 0 ? translate({id: 'due.body.done', message: 'Every answer is done. Read it once more, then send it in.'})
    : left === 1 ? translate({id: 'due.body.one', message: 'One answer to go: proof of insurance.'})
    : translate({id: 'due.body.n', message: '{n} answers still need you.'}, {n: String(left)});
  return (
    <div className={styles.demo}>
      <p className={styles.hint} id="due-hint"><Translate id="due.hint">Pick a day to see the reminder you get</Translate></p>
      <div className={styles.line} role="group" aria-labelledby="due-hint" style={{'--at': at / (DAYS.length - 1)} as React.CSSProperties}>
        {DAYS.map((x, i) => (
          <button key={x.d} type="button" aria-pressed={i === at} data-past={i < at} onClick={() => setAt(i)}><i />{label(x.d)}</button>
        ))}
      </div>
      <div className={styles.card} aria-live="polite">
        <h4 key={`h-${at}`}>{subject}</h4>
        <p key={`p-${at}`}>{body}</p>
        <div className={styles.bar}><span style={{width: `${(done / TOTAL) * 100}%`}} /></div>
        <small>{translate({id: 'due.count', message: '{a} of {b} answered'}, {a: String(done), b: String(TOTAL)})}</small>
      </div>
    </div>
  );
}
