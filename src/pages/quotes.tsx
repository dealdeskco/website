import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Translate, {translate} from '@docusaurus/Translate';
import TradeQuote from '@site/src/components/TradeQuote';
import ProposalFlow from '@site/src/components/ProposalFlow';
import SealCheck from '@site/src/components/SealCheck';
import Closing from '@site/src/components/Closing';
import s from '@site/src/css/site.module.css';

const SIGNUP = 'https://app.dealdesk.studio/login?signup=1';

const STEPS = [
  {h: translate({id: 'quotes.step.1.h', message: 'Tell it about the job'}), p: translate({id: 'quotes.step.1.p', message: 'Type a few notes, paste an email, or say it out loud on the drive home.'})},
  {h: translate({id: 'quotes.step.2.h', message: 'Look it over'}), p: translate({id: 'quotes.step.2.p', message: 'You get a finished quote with your logo and your prices. Change anything.'})},
  {h: translate({id: 'quotes.step.3.h', message: 'Get it signed'}), p: translate({id: 'quotes.step.3.p', message: 'Hand over your phone, or email a link. They sign with a finger.'})},
];
const WITH = [
  {h: translate({id: 'quotes.with.1.h', message: 'A folder for each client'}), p: translate({id: 'quotes.with.1.p', message: 'Every quote, contract and earlier version, kept under the client’s name.'})},
  {h: translate({id: 'quotes.with.2.h', message: 'Your look, set up once'}), p: translate({id: 'quotes.with.2.p', message: 'Add your logo, colors and terms one time. Every document after that carries them.'})},
  {h: translate({id: 'quotes.with.3.h', message: 'English or Spanish'}), p: translate({id: 'quotes.with.3.p', message: 'Send each document in the language your client prefers.'})},
  {h: translate({id: 'quotes.with.4.h', message: 'Photos and mockups'}), p: translate({id: 'quotes.with.4.p', message: 'Put a picture of the site or the design right in the proposal.'})},
];

export default function Quotes(): React.ReactElement {
  return (
    <Layout
      title={translate({id: 'quotes.meta.title', message: 'Quotes & proposals'})}
      description={translate({id: 'quotes.meta.description', message: 'Say what the job is. Deal Desk turns it into a quote with your logo and prices, ready for your customer to sign.'})}>
      <main className={s.berry}>
        <header className={s.hero}>
          <div className={s.wrap}>
            <h1 className={s.h1}>
              <Translate id="quotes.h1.a">You do the work.</Translate>{' '}
              <em><Translate id="quotes.h1.b">We’ll write it up.</Translate></em>
            </h1>
            <p className={s.lede}><Translate id="quotes.lede">Say what the job is. Deal Desk turns it into a quote with your logo and prices, ready for your customer to sign.</Translate></p>
            <div className={s.actions}>
              <Link className={s.go} to={SIGNUP}><Translate id="site.cta.draft">Start a free draft</Translate></Link>
              <Link className={s.quiet} to="/pricing"><Translate id="common.cta.seePricing">See pricing</Translate></Link>
            </div>
          </div>
        </header>
        <div className={s.wrap}><TradeQuote /></div>

        <section className={s.section}>
          <div className={s.wrap}>
            <ol className={s.steps}>
              {STEPS.map((x) => <li key={x.h}><h2 className={s.h3}>{x.h}</h2><p className={s.p}>{x.p}</p></li>)}
            </ol>
          </div>
        </section>

        <section className={s.section} style={{paddingTop: 0}}>
          <div className={s.wrap}>
            <div className={`${s.head} ${s.center}`}>
              <h2 className={s.h2}><Translate id="quotes.flow.h">One job, from notes to signature</Translate></h2>
            </div>
            <ProposalFlow />
          </div>
        </section>

        <section className={`${s.section} ${s.tint}`}>
          <div className={`${s.wrap} ${s.split}`}>
            <div>
              <h2 className={s.h2}><Translate id="quotes.seal.h">If anyone changes it, you’ll know</Translate></h2>
              <p className={s.p}><Translate id="quotes.seal.p">Once a quote is signed, it’s sealed. You and your customer can both check that a copy is the real one, and see who signed it and when.</Translate></p>
            </div>
            <SealCheck />
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <div className={s.head}><h2 className={s.h2}><Translate id="quotes.with.h">Also on your desk</Translate></h2></div>
            <ul className={s.list}>
              {WITH.map((x) => <li key={x.h}><b>{x.h}</b><span>{x.p}</span></li>)}
            </ul>
            <p className={s.fine}>
              <Translate id="quotes.faq">Wondering about something?</Translate>{' '}
              <Link to="/faq"><Translate id="quotes.faq.link">See the questions people ask</Translate></Link>
            </p>
          </div>
        </section>

        <Closing
          title={translate({id: 'quotes.close.h', message: 'Try it on the last job you quoted.'})}
          note={translate({id: 'quotes.close.p', message: 'Drafting is free, and you can send three a month without paying.'})}
        />
      </main>
    </Layout>
  );
}
