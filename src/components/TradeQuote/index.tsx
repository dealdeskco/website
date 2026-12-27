import React, {useState} from 'react';
import Translate, {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

type Trade = {id: string; label: string; business: string; color: string; say: string; lines: [string, number][]};

/** Pick your trade, read what you would have said, and see the quote it becomes. Then sign it, as
 *  the customer would. The figures in each note are the figures on its quote. */
const TRADES: Trade[] = [
  {
    id: 'muralist', label: translate({id: 'trade.muralist', message: 'Muralist'}), business: 'Painted Door Studio', color: '#9b3b57',
    say: translate({id: 'trade.muralist.say', message: 'Mural on the side wall of the café, about 20 feet. $600 for the design, $3,400 to paint it, $250 to seal it.'}),
    lines: [
      [translate({id: 'trade.muralist.1', message: 'Mural design'}), 600],
      [translate({id: 'trade.muralist.2', message: 'Painting, side wall'}), 3400],
      [translate({id: 'trade.muralist.3', message: 'Protective sealing'}), 250],
    ],
  },
  {
    id: 'florist', label: translate({id: 'trade.florist', message: 'Florist'}), business: 'Fern & Thistle', color: '#4f6b4a',
    say: translate({id: 'trade.florist.say', message: 'Wedding in May. Bridal bouquet $220, twelve centerpieces at $85, flowers for the arch $640, delivery and setup $150.'}),
    lines: [
      [translate({id: 'trade.florist.1', message: 'Bridal bouquet'}), 220],
      [translate({id: 'trade.florist.2', message: 'Centerpieces, 12 at $85'}), 1020],
      [translate({id: 'trade.florist.3', message: 'Arch flowers'}), 640],
      [translate({id: 'trade.florist.4', message: 'Delivery and setup'}), 150],
    ],
  },
  {
    id: 'contractor', label: translate({id: 'trade.contractor', message: 'Contractor'}), business: 'Hollis Home Repair', color: '#8a5a24',
    say: translate({id: 'trade.contractor.say', message: 'Replace the back deck, 14 by 20. Materials $3,900, labor $4,200, and we haul the old one away for $350.'}),
    lines: [
      [translate({id: 'trade.contractor.1', message: 'Decking materials'}), 3900],
      [translate({id: 'trade.contractor.2', message: 'Labor'}), 4200],
      [translate({id: 'trade.contractor.3', message: 'Haul away the old deck'}), 350],
    ],
  },
  {
    id: 'photographer', label: translate({id: 'trade.photographer', message: 'Photographer'}), business: 'Juniper Photo', color: '#3d5f86',
    say: translate({id: 'trade.photographer.say', message: 'Family session on Saturday, ninety minutes, $350. They want the album for $180 and two large prints at $40.'}),
    lines: [
      [translate({id: 'trade.photographer.1', message: 'Family session, 90 minutes'}), 350],
      [translate({id: 'trade.photographer.2', message: 'Album'}), 180],
      [translate({id: 'trade.photographer.3', message: 'Large prints, 2 at $40'}), 80],
    ],
  },
  {
    id: 'caterer', label: translate({id: 'trade.caterer', message: 'Caterer'}), business: 'Marigold Kitchen', color: '#a34a22',
    say: translate({id: 'trade.caterer.say', message: 'Lunch for 60 at $24 a person, two servers at $180 each, and $220 for the rentals.'}),
    lines: [
      [translate({id: 'trade.caterer.1', message: 'Lunch, 60 at $24'}), 1440],
      [translate({id: 'trade.caterer.2', message: 'Servers, 2 at $180'}), 360],
      [translate({id: 'trade.caterer.3', message: 'Rentals'}), 220],
    ],
  },
];
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

export default function TradeQuote(): React.ReactElement {
  const [at, setAt] = useState(0);
  const [signed, setSigned] = useState(false);
  const t = TRADES[at];
  const total = t.lines.reduce((s, [, n]) => s + n, 0);
  return (
    <div className={styles.demo}>
      <div className={styles.picker} role="group" aria-label={translate({id: 'trade.pick', message: 'Pick your trade'})}>
        <span className={styles.pickLabel}><Translate id="trade.iam">I’m a</Translate></span>
        {TRADES.map((x, i) => (
          <button key={x.id} type="button" aria-pressed={i === at} onClick={() => { setAt(i); setSigned(false); }}>{x.label}</button>
        ))}
      </div>
      <div className={styles.stage} aria-live="polite" style={{'--brand': t.color} as React.CSSProperties}>
        <div className={styles.said} key={`s-${t.id}`}>
          <h3><Translate id="trade.said">What you say</Translate></h3>
          <p>“{t.say}”</p>
        </div>
        <div className={styles.quote} key={`q-${t.id}`}>
          <div className={styles.brand}>
            <i aria-hidden="true">{t.business[0]}</i>
            <span>{t.business}</span>
            <b><Translate id="doors.quote.paper">Quote</Translate></b>
          </div>
          <dl>
            {t.lines.map(([d, n], i) => (
              <div key={d} style={{animationDelay: `${0.25 + i * 0.14}s`}}><dt>{d}</dt><dd>{usd(n)}</dd></div>
            ))}
            <div className={styles.total} style={{animationDelay: `${0.3 + t.lines.length * 0.14}s`}}>
              <dt><Translate id="home.doc.total">Total</Translate></dt><dd>{usd(total)}</dd>
            </div>
          </dl>
          <button type="button" className={styles.sign} onClick={() => setSigned(true)} disabled={signed}>
            {signed ? (
              <svg viewBox="0 0 120 26" aria-hidden="true"><path pathLength={1} d="M4 21c4-12 8-18 11-17 3 1 2 11-1 15-3 4-6 3-5-2 2-11 11-18 18-17 5 1 5 6 1 10-4 4-8 5-10 3-2-2 3-6 9-7 13-3 22 5 33 3 8-1 13-5 17-10-5 8-11 13-20 14" /></svg>
            ) : (
              <span><Translate id="trade.sign">Tap to sign as the customer</Translate></span>
            )}
          </button>
          <p className={styles.state}>
            {signed ? <strong><Translate id="trade.signed">Signed. You both get a copy.</Translate></strong> : <Translate id="trade.unsigned">Waiting for a signature</Translate>}
          </p>
        </div>
      </div>
      <p className={styles.caption}><Translate id="trade.caption">Sample businesses and prices. Yours will have your own logo and colors.</Translate></p>
    </div>
  );
}
