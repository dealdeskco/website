import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Translate, {translate} from '@docusaurus/Translate';
import styles from './index.module.css';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import Closing from '@site/src/components/Closing';
import {FAQ} from '@site/src/data/faq';
import s from '@site/src/css/site.module.css';
import own from './pricing.module.css';

const Tick = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M2.5 8.5l4 4 7-9" fill="none" stroke="currentColor" strokeWidth="2.4"
          strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const APP = 'https://app.dealdesk.studio';
const SIGNUP = `${APP}/login?signup=1`;

// Mirrors plans.mjs in the application, which is the billing source of truth. If a price changes
// there it must change here -- they are two systems and nothing enforces agreement between them.
// Gated in the app: the company library and developer access (the API, MCP and CLI), from Starter
// up, and RFP responses, the RFP add-on. What every plan has is said once, under the cards.
const DEV = translate({id: 'pricing.plan.assistant', message: 'Works with your AI assistant'});
const LIBRARY = translate({id: 'pricing.plan.remembers', message: 'Drafts from your past documents'});
// Connected drives: SharePoint, OneDrive and Google Drive are all live in the app.
const DRIVES = translate({id: 'pricing.plan.drives.all', message: 'SharePoint, OneDrive and Google Drive'});

const PLANS = [
  {
    name: translate({id: 'pricing.plan.free.name', message: 'Free'}),
    price: '$0',
    rate: translate({id: 'pricing.plan.free.rate', message: 'No card needed'}),
    blurb: translate({id: 'pricing.plan.free.blurb', message: 'For trying it out, or the quiet months of a seasonal business.'}),
    features: [
      translate({id: 'pricing.plan.users.one', message: '1 user'}),
      translate({id: 'pricing.plan.free.sends', message: '3 sent deals a month'}),
    ],
    cta: translate({id: 'common.cta.startFree', message: 'Start free'}),
    pick: false,
  },
  {
    name: 'Starter',
    price: '$9',
    rate: translate({id: 'pricing.plan.starter.rate', message: '50 sent deals/month included, then $0.50/deal'}),
    blurb: translate({id: 'pricing.plan.starter.blurb', message: 'For a small business sending quotes and contracts to its customers.'}),
    features: [
      translate({id: 'pricing.plan.users.one', message: '1 user'}),
      translate({id: 'pricing.plan.starter.sends', message: '50 sent deals a month'}),
      LIBRARY,
      DEV,
    ],
    cta: translate({id: 'pricing.plan.starter.cta', message: 'Start Starter'}),
    pick: true,
  },
  {
    name: 'Pro',
    price: '$19',
    rate: translate({id: 'pricing.plan.pro.rate', message: '200 sent deals/month included, then $0.25/deal'}),
    blurb: translate({id: 'pricing.plan.pro.blurb', message: 'For small teams sending proposals every week.'}),
    features: [
      translate({id: 'pricing.plan.users.five', message: 'Up to 5 users'}),
      translate({id: 'pricing.plan.pro.sends', message: '200 sent deals a month'}),
      LIBRARY,
      DEV,
      DRIVES,
    ],
    cta: translate({id: 'pricing.plan.pro.cta', message: 'Start Pro'}),
    pick: false,
  },
  {
    name: 'Team',
    price: '$49',
    rate: translate({id: 'pricing.plan.team.rate', message: '1,000 sent deals/month included, then $0.10/deal'}),
    blurb: translate({id: 'pricing.plan.team.blurb', message: 'For growing businesses that run on proposals.'}),
    features: [
      translate({id: 'pricing.plan.users.unlimited', message: 'Unlimited users'}),
      translate({id: 'pricing.plan.team.sends', message: '1,000 sent deals a month'}),
      LIBRARY,
      DEV,
      DRIVES,
    ],
    cta: translate({id: 'pricing.plan.team.cta', message: 'Start Team'}),
    pick: false,
  },
];

// Enterprise is sold by contract and invoiced (plans.mjs `enterprise`, enterprise.mjs in the app), so
// it has no price here. Each line is something the app does for an Enterprise account today; nothing
// planned is listed: pilot features stay off the card until a shipped feature is gated by them. The
// allowance and the seats are numbers in each contract, so none is printed.
const ENTERPRISE = [
  translate({id: 'pricing.enterprise.team', message: 'Everything in Team'}),
  translate({id: 'pricing.enterprise.rfp', message: 'RFP responder and bid matching included'}),
  translate({id: 'pricing.enterprise.responses', message: 'A monthly allowance of RFP responses, set in your contract'}),
  translate({id: 'pricing.enterprise.users', message: 'Users set in your contract, or unlimited'}),
  translate({id: 'pricing.enterprise.support', message: 'Priority support from inside the app, with replies within one business day'}),
  translate({id: 'pricing.enterprise.usage', message: 'A monthly usage report to check each invoice against'}),
];


// The three billing questions worth answering before a card goes in; the rest are on /faq.
const QUESTIONS = FAQ.flatMap((g) => g.items).filter((i) => ['counts', 'over', 'cancel'].includes(i.id));

export default function Pricing(): React.ReactElement {
  useBrokenLinks().collectAnchor('rfp'); // linked from /rfp
  return (
    <Layout
      title={translate({id: 'pricing.meta.title', message: 'Pricing'})}
      description={translate({
        id: 'pricing.meta.description',
        message:
          'Drafting is free and stays free. Send three deals a month at no cost. Need more? Plans start at $9.',
      })}>
      <main className={s.berry}>
        <header className={s.hero}>
          <div className={s.wrap}>
            <h1 className={s.h1}>
              <Translate id="pricing.h1.a">Free to start.</Translate>{' '}
              <em><Translate id="pricing.h1.b">Fair as you grow.</Translate></em>
            </h1>
            <p className={s.lede}>
              <Translate id="pricing.lede2">Write as many drafts as you like, and send three a month for free. Paid plans start at $9.</Translate>
            </p>
          </div>
        </header>

        <div className={s.wrap}>
          <div className={styles.plans}>
            {PLANS.map((p) => (
              <div key={p.name} className={`${styles.plan} ${p.pick ? styles.planPick : ''}`}>
                {p.pick && <span className={styles.planBadge}><Translate id="pricing.plans.mostPopular">Most popular</Translate></span>}
                <h3 className={styles.planName}>{p.name}</h3>
                <div className={styles.planFig}>
                  <b>{p.price}</b>
                  <span><Translate id="pricing.plan.perMonth">/month</Translate></span>
                </div>
                <div className={styles.planRate}>{p.rate}</div>
                <p className={styles.planBlurb}>{p.blurb}</p>
                <ul className={styles.planList}>
                  {p.features.map((f) => (
                    <li key={f}><Tick />{f}</li>
                  ))}
                </ul>
                <Link className={`${p.pick ? styles.go : styles.alt} ${styles.planCta}`} to={SIGNUP}>
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>
          <p className={s.fine}>
            <Translate id="pricing.every">Every plan includes AI drafting, signatures, your own branding, and documents in English or Spanish.</Translate>{' '}
            <Translate id="pricing.plans.terms">Prices in USD. Taxes may apply.</Translate>
          </p>
        </div>

        {/* Mirrors plans.mjs ADDONS in the application (rfp_std, rfp_pro). */}
        <section className={`${s.section} ${s.evergreen}`} id="rfp">
          <div className={s.wrap}>
            <div className={own.bids}>
              <div>
                <h2 className={s.h2}><Translate id="pricing.bids.h">Add contract opportunities</Translate></h2>
                <p className={s.p}><Translate id="pricing.bids.p">Matching bids and grants by email, drafted responses, and deadline reminders. Add it to any paid plan.</Translate></p>
                <div className={`${s.actions} ${s.left}`}><Link className={s.quiet} to="/rfp"><Translate id="common.cta.seeHowItWorks">See how it works</Translate></Link></div>
              </div>
              <div className={own.tier}>
                <h3><Translate id="pricing.addon.std.name">RFP Responder</Translate></h3>
                <p className={own.price}>$99<span><Translate id="pricing.plan.perMonth">/month</Translate></span></p>
                <p><Translate id="pricing.bids.std">3 responses a month, then $39 each. Or $990 for the year.</Translate></p>
              </div>
              <div className={own.tier}>
                <h3><Translate id="pricing.addon.pro.name">RFP Responder Pro</Translate></h3>
                <p className={own.price}>$299<span><Translate id="pricing.plan.perMonth">/month</Translate></span></p>
                <p><Translate id="pricing.bids.pro">10 responses a month, then $35 each. Or $2,990 for the year.</Translate></p>
              </div>
            </div>
            <p className={s.fine}><Translate id="pricing.bids.note">A response is one document you answer, however many drafts it takes.</Translate></p>
          </div>
        </section>

        <section className={s.section} style={{paddingTop: 0}}>
          <div className={s.wrap}>
          {/* The fifth plan, across the full width under the four: it is bought differently (a contract
              and an invoice, not a card), so it is not one more column to compare prices in. */}
          <div className={`${styles.plan} ${styles.planWide}`} id="enterprise">
            <div>
              <h3 className={styles.planName}><Translate id="pricing.enterprise.name">Enterprise</Translate></h3>
              <div className={`${styles.planFig} ${styles.planFigWord}`}>
                <b><Translate id="pricing.enterprise.price">Contact us</Translate></b>
              </div>
              <div className={styles.planRate}>
                <Translate id="pricing.enterprise.rate">Billed by invoice under your contract</Translate>
              </div>
              <p className={styles.planBlurb}>
                <Translate id="pricing.enterprise.blurb">
                  For organizations that answer RFPs every month and buy through procurement: a
                  contract and an invoice, not a card.
                </Translate>
              </p>
            </div>
            <ul className={styles.planList}>
              {ENTERPRISE.map((f) => (
                <li key={f}><Tick />{f}</li>
              ))}
            </ul>
            <div className={styles.planWideCta}>
              <Link className={`${styles.alt} ${styles.planCta}`} to="/contact">
                <Translate id="pricing.enterprise.cta">Contact us</Translate>
              </Link>
              <span className={styles.terms}>
                <Translate id="pricing.enterprise.email">or email</Translate>{' '}
                <a href="mailto:info@dealdesk.studio?subject=Enterprise">info@dealdesk.studio</a>
              </span>
            </div>
          </div>
          </div>
        </section>

        <section className={s.section} style={{paddingTop: 0}}>
          <div className={s.wrap}>
            <ul className={s.list}>
              {QUESTIONS.map((q) => <li key={q.id}><b>{q.q}</b><span>{q.a}</span></li>)}
            </ul>
            <p className={s.fine}><Link to="/faq"><Translate id="pricing.allFaq">See every question</Translate></Link></p>
          </div>
        </section>

        <Closing
          title={translate({id: 'pricing.close.heading', message: 'Quote the next job today.'})}
          note={translate({id: 'pricing.close.note', message: 'Drafting costs nothing, and there is no card to start.'})}
        />
      </main>
    </Layout>
  );
}
