import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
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

export default function Doors(): React.ReactElement {
  const [quote, setQuote] = useState(0);
  const [bid, setBid] = useState(0);
  return (
    <div className={styles.doors}>
      <section className={`${styles.door} ${styles.berry}`} onMouseEnter={() => setQuote((n) => n + 1)}>
        <p className={styles.kind}><Translate id="doors.quote.kind">Client work</Translate></p>
        <h2><Link to="/quotes"><Translate id="doors.quote.h">Quotes & proposals</Translate></Link></h2>
        <p className={styles.p}>
          <Translate id="doors.quote.p2">Create, send, sign and organize your client paperwork.</Translate>
        </p>
        <p className={styles.who}><Translate id="doors.quote.who">For florists, muralists, contractors and anyone who quotes a job.</Translate></p>
        <div className={styles.act}>
          <Link className={styles.go} to={SIGNUP}><Translate id="site.cta.draft">Start a free draft</Translate></Link>
          <Link className={styles.more} to="/quotes"><Translate id="common.cta.seeHowItWorks">See how it works</Translate></Link>
        </div>
        <QuoteScene key={quote} />
      </section>
      <section className={`${styles.door} ${styles.navy}`} onMouseEnter={() => setBid((n) => n + 1)}>
        <p className={styles.kind}><Translate id="doors.bid.kind">Opportunities</Translate></p>
        <h2><Link to="/rfp"><Translate id="doors.bid.h">RFPs, RFIs & grants</Translate></Link></h2>
        <p className={styles.p}>
          <Translate id="doors.bid.p2">Discover opportunities, draft responses and track deadlines.</Translate>
        </p>
        <p className={styles.who}><Translate id="doors.bid.who">For companies that bid, from a two-person studio to a full proposal team.</Translate></p>
        <div className={styles.act}>
          <Link className={styles.go} to="/rfp"><Translate id="doors.bid.cta">Explore contract opportunities</Translate></Link>
        </div>
        <BidScene key={bid} />
      </section>
    </div>
  );
}
