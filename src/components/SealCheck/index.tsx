import React, {useState} from 'react';
import Translate from '@docusaurus/Translate';
import styles from './styles.module.css';

/** What the seal is for, shown rather than explained: change the price on a signed quote and the
 *  check fails. This is what the app's verify page does with the real file. */
export default function SealCheck(): React.ReactElement {
  const [changed, setChanged] = useState(false);
  return (
    <div className={styles.demo} data-changed={changed}>
      <div className={styles.doc}>
        <div className={styles.row}><span><Translate id="trade.muralist.1">Mural design</Translate></span><span>$600</span></div>
        <div className={styles.row}><span><Translate id="trade.muralist.2">Painting, side wall</Translate></span><span>$3,400</span></div>
        <div className={styles.row}><span><Translate id="trade.muralist.3">Protective sealing</Translate></span><span>$250</span></div>
        <div className={`${styles.row} ${styles.total}`}><span><Translate id="home.doc.total">Total</Translate></span><b key={String(changed)}>{changed ? '$2,450' : '$4,250'}</b></div>
        <svg className={styles.ink} viewBox="0 0 120 26" aria-hidden="true"><path d="M4 21c4-12 8-18 11-17 3 1 2 11-1 15-3 4-6 3-5-2 2-11 11-18 18-17 5 1 5 6 1 10-4 4-8 5-10 3-2-2 3-6 9-7 13-3 22 5 33 3 8-1 13-5 17-10-5 8-11 13-20 14" /></svg>
      </div>
      <p className={styles.verdict} role="status">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d={changed ? 'M5 5l10 10M15 5L5 15' : 'M4 10.5l4 4 8-9.5'} /></svg>
        {changed
          ? <Translate id="seal.bad">This is not the signed copy. It was changed after signing.</Translate>
          : <Translate id="seal.ok">This matches the signed copy.</Translate>}
      </p>
      <button type="button" onClick={() => setChanged(!changed)}>
        {changed ? <Translate id="seal.restore">Put the price back</Translate> : <Translate id="seal.change">Try changing the price</Translate>}
      </button>
    </div>
  );
}
