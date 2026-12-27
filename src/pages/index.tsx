import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Translate, {translate} from '@docusaurus/Translate';
import Doors from '@site/src/components/Doors';
import ProposalFlow from '@site/src/components/ProposalFlow';
import RfpMatrix from '@site/src/components/RfpMatrix';
import Closing from '@site/src/components/Closing';
import s from '@site/src/css/site.module.css';

/** One working demo at a time: a visitor came for one side or the other, not both at once. */
function Watch() {
  const [side, setSide] = useState<'quote' | 'bid'>('quote');
  return (
    <section className={s.section}>
      <div className={s.wrap}>
        <div className={`${s.head} ${s.center}`}>
          <h2 className={s.h2}><Translate id="home.watch.h">Watch the paperwork do itself</Translate></h2>
          <p className={s.p}><Translate id="home.watch.p">You check it, change anything you like, and decide when it goes out.</Translate></p>
        </div>
        <div className={s.switch} role="tablist" aria-label={translate({id: 'home.watch.pick', message: 'Choose a demo'})}>
          <button type="button" role="tab" id="tab-quote" aria-controls="watch" aria-selected={side === 'quote'} onClick={() => setSide('quote')}>
            <Translate id="home.watch.quote">Writing a quote</Translate>
          </button>
          <button type="button" role="tab" id="tab-bid" aria-controls="watch" aria-selected={side === 'bid'} onClick={() => setSide('bid')}>
            <Translate id="home.watch.bid">Answering a request for proposals</Translate>
          </button>
        </div>
        <div id="watch" role="tabpanel" aria-labelledby={`tab-${side}`}>
          {side === 'quote' ? <ProposalFlow /> : <div style={{maxWidth: 780, margin: '0 auto'}}><RfpMatrix /></div>}
        </div>
      </div>
    </section>
  );
}

export default function Home(): React.ReactElement {
  return (
    <Layout
      title={translate({id: 'home.meta.title3', message: 'Two sides of your business. One virtual desk.'})}
      description={translate({
        id: 'home.meta.description2',
        message: 'Turn call notes into a signed quote, or find and answer your next contract. Deal Desk handles the paperwork so you can get back to the work.',
      })}>
      <main className={s.berry}>
        <header className={s.hero}>
          <div className={s.wrap}>
            <h1 className={s.h1}>
              <Translate id="home.h1.a">Two sides of your business.</Translate>{' '}
              <em><Translate id="home.h1.b">One virtual desk.</Translate></em>
            </h1>
            <p className={`${s.lede} ${s.ledeInk}`}><Translate id="home.lede.1">Manage the work you have. Win the work you want.</Translate></p>
            <p className={s.lede}><Translate id="home.lede.2">Everything organized. More time for what matters.</Translate></p>
          </div>
        </header>
        <div className={s.wrap}><Doors /></div>

        <Watch />

        <section className={s.section} style={{paddingTop: 0}}>
          <div className={`${s.wrap} ${s.three}`}>
            <div>
              <h3 className={s.h3}><Translate id="home.trust.1.h">You have the last word</Translate></h3>
              <p className={s.p}><Translate id="home.trust.1.p">Nothing goes to a customer until you read it and send it.</Translate></p>
            </div>
            <div>
              <h3 className={s.h3}><Translate id="home.trust.2.h">It looks like your business</Translate></h3>
              <p className={s.p}><Translate id="home.trust.2.p">Your logo, your colors and your prices, on the document and the email that carries it.</Translate></p>
            </div>
            <div>
              <h3 className={s.h3}><Translate id="home.trust.3.h">Your files stay yours</Translate></h3>
              <p className={s.p}><Translate id="home.trust.3.p">We don’t sell them, and we don’t use them to train AI.</Translate></p>
            </div>
          </div>
        </section>

        <section className={s.section} style={{paddingTop: 0}}>
          <div className={`${s.wrap} ${s.two}`}>
            <div>
              <h2 className={s.h2}><Translate id="home.price.heading">Drafting is free</Translate></h2>
              <p className={s.p}><Translate id="home.price.note">Send three deals a month at no cost. Need more? Plans start at $9.</Translate></p>
              <div className={`${s.actions} ${s.left}`}><Link className={s.quiet} to="/pricing"><Translate id="common.cta.seePricing">See pricing</Translate></Link></div>
            </div>
            <div>
              <h2 className={s.h2}><Translate id="home.story.h">Made for people with real work to do</Translate></h2>
              <p className={s.p}><Translate id="home.story.p">You settled the price standing in the customer’s garden. The next two hours shouldn’t go to typing it up.</Translate></p>
              <div className={`${s.actions} ${s.left}`}><Link className={s.quiet} to="/our-story"><Translate id="home.story.link">Read our story</Translate></Link></div>
            </div>
          </div>
        </section>

        <Closing
          title={translate({id: 'home.close.heading', message: 'Send the next one the same day.'})}
          note={translate({id: 'home.close.note2', message: 'Try it on the last job you quoted. No credit card.'})}
        />
      </main>
    </Layout>
  );
}
