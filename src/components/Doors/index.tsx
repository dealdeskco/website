import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import useInView from '@site/src/components/useInView';
import styles from './styles.module.css';

const SIGNUP = 'https://app.dealdesk.studio/login?signup=1';

/** Notes become a signed quote. Plays on arrival, and again when someone comes back to the door. */
function QuoteScene() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.note}>
        <Translate id="doors.quote.note">Side wall mural, about 20 feet. $4,250 with the design.</Translate>
      </div>
      <div className={styles.paper}>
        <div className={styles.paperTop}>
          <i /><b><Translate id="doors.quote.paper">Quote</Translate></b>
        </div>
        <u /><u /><u />
        <div className={styles.total}><span><Translate id="home.doc.total">Total</Translate></span><b>$4,250</b></div>
        <svg viewBox="0 0 120 26"><path pathLength={1} d="M4 21c4-12 8-18 11-17 3 1 2 11-1 15-3 4-6 3-5-2 2-11 11-18 18-17 5 1 5 6 1 10-4 4-8 5-10 3-2-2 3-6 9-7 13-3 22 5 33 3 8-1 13-5 17-10-5 8-11 13-20 14" /></svg>
      </div>
    </div>
  );
}

/** The morning's bids arrive, and the one that fits is picked out. */
function BidScene() {
  const rows = [
    {t: translate({id: 'doors.bid.1', message: 'Courthouse lighting upgrade'}), fit: true},
    {t: translate({id: 'doors.bid.2', message: 'State office generator'}), fit: true},
    {t: translate({id: 'doors.bid.3', message: 'Parking lot resurfacing'}), fit: false},
  ];
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.inbox}>
        <div className={styles.inboxTop}><Translate id="doors.bid.title">New bids that fit your company</Translate></div>
        {rows.map((r) => (
          <div key={r.t} className={styles.bid} data-fit={r.fit}>
            <span>{r.t}</span>
            {r.fit && <em><Translate id="doors.bid.fit">Good fit</Translate></em>}
          </div>
        ))}
      </div>
    </div>
  );
}

/** What each side does, as a checklist. Only things the application does today: it has no Venmo or
 *  Zelle option and no deposit field, so neither is promised here. */
const QUOTE_DOES = [
  translate({id: 'doors.quote.do.1', message: 'Turn conversations and notes into professional quotes and proposals.'}),
  translate({id: 'doors.quote.do.2', message: 'Personalize everything with your logo and colors.'}),
  translate({id: 'doors.quote.do.3', message: 'Add your prices, discounts, taxes and payment terms.'}),
  translate({id: 'doors.quote.do.4', message: 'Collect electronic signatures from any device.'}),
  translate({id: 'doors.quote.do.5', message: 'Keep drafts and signed documents organized by client.'}),
  translate({id: 'doors.quote.do.6', message: 'Create documents in English or Spanish.'}),
];
const BID_DOES = [
  translate({id: 'doors.bid.do.1', message: 'Discover government contracts that match your business.'}),
  translate({id: 'doors.bid.do.2', message: 'Receive new opportunities directly in your inbox.'}),
  translate({id: 'doors.bid.do.3', message: 'Get help with RFPs, RFIs and grant applications.'}),
  translate({id: 'doors.bid.do.4', message: 'Turn your past work into responses that sound like you.'}),
  translate({id: 'doors.bid.do.5', message: 'Identify requirements and missing information.'}),
  translate({id: 'doors.bid.do.6', message: 'Track your progress and upcoming deadlines.'}),
  translate({id: 'doors.bid.do.7', message: 'Get automatic reminders before submissions are due.'}),
];

function Checklist({items}: {items: string[]}) {
  return (
    <ul className={styles.does}>
      {items.map((x, i) => (
        <li key={x} style={{'--i': i} as React.CSSProperties}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path pathLength={1} d="M3.5 10.5l4.2 4.4L16.5 5.5" /></svg>
          {x}
        </li>
      ))}
    </ul>
  );
}

/** Holds a scene's space and starts it when it is reached. */
function Stage({children}: {children: React.ReactNode}) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return <div ref={ref} className={styles.stage}>{seen && children}</div>;
}

export default function Doors(): React.ReactElement {
  const [quote, setQuote] = useState(0);
  const [bid, setBid] = useState(0);
  return (
    <div className={styles.doors}>
      <section className={`${styles.door} ${styles.berry}`} onMouseEnter={() => setQuote((n) => n + 1)}>
        <p className={styles.kind}><Translate id="doors.quote.kind">Manage your business</Translate></p>
        <h2><Link to="/quotes"><Translate id="doors.quote.h">Quotes & proposals</Translate></Link></h2>
        <p className={styles.from}><Translate id="doors.quote.from">From conversation to signed agreement.</Translate></p>
        <Checklist items={QUOTE_DOES} />
        <div className={styles.act}>
          <Link className={styles.go} to={SIGNUP}><Translate id="doors.quote.cta">Create my first draft</Translate></Link>
          <span className={styles.fine}><Translate id="doors.quote.fine">Free to draft. No credit card required.</Translate></span>
        </div>
        <Stage><QuoteScene key={quote} /></Stage>
      </section>
      <section className={`${styles.door} ${styles.evergreen}`} onMouseEnter={() => setBid((n) => n + 1)}>
        <p className={styles.kind}><Translate id="doors.bid.kind">Grow your business</Translate></p>
        <h2><Link to="/rfp"><Translate id="doors.bid.h">Contracts & grants</Translate></Link></h2>
        <p className={styles.from}><Translate id="doors.bid.from">From finding opportunities to applying.</Translate></p>
        <Checklist items={BID_DOES} />
        <div className={styles.act}>
          <Link className={styles.go} to="/rfp"><Translate id="doors.bid.cta">Discover opportunities</Translate></Link>
          <span className={styles.fine}><Translate id="doors.bid.fine">Your next opportunity could already be waiting.</Translate></span>
        </div>
        <Stage><BidScene key={bid} /></Stage>
      </section>
    </div>
  );
}
