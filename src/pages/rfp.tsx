import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Translate, {translate} from '@docusaurus/Translate';
import BidExamples from '@site/src/components/BidExamples';
import BidFinder from '@site/src/components/BidFinder';
import RfpMatrix from '@site/src/components/RfpMatrix';
import DeadlineTracker from '@site/src/components/DeadlineTracker';
import Closing from '@site/src/components/Closing';
import s from '@site/src/css/site.module.css';

const SIGNUP = 'https://app.dealdesk.studio/login?signup=1';

/** The contract side: finding and answering RFPs, RFIs and grants. The address stays /rfp because
 *  the app, emails and search results already point here. */
export default function Rfp(): React.ReactElement {
  return (
    <Layout
      title={translate({id: 'rfp.meta.title2', message: 'RFPs, RFIs & grants'})}
      description={translate({id: 'rfp.meta.description2', message: 'Find contracts and grants that fit your company, draft the response from your past work, and get a reminder before each deadline.'})}>
      <main className={s.evergreen}>
        <header className={s.hero}>
          <div className={s.wrap}>
            <h1 className={s.h1}>
              <Translate id="rfp.h1.a">Find the right fit.</Translate>{' '}
              <em><Translate id="rfp.h1.b">Make your case.</Translate></em>
            </h1>
            <p className={s.lede}><Translate id="rfp.lede2">Draft bid responses and grant applications in your own voice. Deal Desk tracks your progress and reminds you as deadlines approach.</Translate></p>
            <div className={s.actions}>
              <Link className={s.go} to={SIGNUP}><Translate id="common.cta.startFree">Start free</Translate></Link>
              <Link className={s.quiet} to="/pricing#rfp"><Translate id="common.cta.seePricing">See pricing</Translate></Link>
            </div>
          </div>
        </header>
        <div className={s.wrap}><BidExamples /></div>

        <section className={s.section}>
          <div className={s.wrap}>
            <div className={s.split}>
              <div>
                <h2 className={s.h2}><Translate id="rfp.find.h">Find a match</Translate></h2>
                <p className={s.p}><Translate id="rfp.find.p">Every morning Deal Desk reads the new postings and picks out the ones that fit the work you do. Get them by email, each with the reason why.</Translate></p>
                <p className={s.p}><Translate id="rfp.find.p2">Already get alerts from another site? Forward them, and they join the list.</Translate></p>
              </div>
              <BidFinder />
            </div>
          </div>
        </section>

        <section className={`${s.section} ${s.tint}`}>
          <div className={s.wrap}>
            <div className={`${s.split} ${s.top}`}>
              <div className={s.follow}>
                <h2 className={s.h2}><Translate id="rfp.draft.h">Draft your response</Translate></h2>
                <p className={s.p}><Translate id="rfp.draft.p">Upload the document. Deal Desk lists everything it asks for, then drafts each answer from your own past proposals and résumés.</Translate></p>
                <p className={s.p}><Translate id="rfp.draft.p2">It points out empty phrases and claims you haven’t backed up, so the answer sounds like you and not like AI. When a fact is missing, it asks you. It doesn’t make one up.</Translate></p>
              </div>
              <RfpMatrix />
            </div>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <div className={s.split}>
              <div>
                <h2 className={s.h2}><Translate id="rfp.track.h">Stay on track</Translate></h2>
                <p className={s.p}><Translate id="rfp.track.p">Know what’s complete, what’s missing and when it’s due. Reminders come by email two weeks, one week, three days and one day before, and again that morning.</Translate></p>
              </div>
              <DeadlineTracker />
            </div>
          </div>
        </section>

        <section className={s.section} style={{paddingTop: 0}}>
          <div className={`${s.wrap} ${s.two}`}>
            <div>
              <h2 className={s.h3}><Translate id="rfp.solo.h">Bidding on your own</Translate></h2>
              <p className={s.p}><Translate id="rfp.solo.p">Add the RFP Responder to any paid plan. It starts at $99 a month and includes three responses.</Translate></p>
              <div className={`${s.actions} ${s.left}`}><Link className={s.quiet} to="/pricing#rfp"><Translate id="common.cta.seePricing">See pricing</Translate></Link></div>
            </div>
            <div>
              <h2 className={s.h3}><Translate id="rfp.team.h">Bidding as a team</Translate></h2>
              <p className={s.p}><Translate id="rfp.team.p">For companies that answer requests every month: a yearly contract, an invoice, and room for everyone who works on the bid.</Translate></p>
              <div className={`${s.actions} ${s.left}`}><Link className={s.quiet} to="/contact"><Translate id="common.cta.talkToUs">Talk to us</Translate></Link></div>
            </div>
          </div>
        </section>

        <Closing
          signature={false}
          title={translate({id: 'rfp.close.h2', message: 'Bring your next deadline.'})}
          note={translate({id: 'rfp.close.p2', message: 'Create a free account, then add the RFP Responder when you’re ready to bid.'})}
        />
      </main>
    </Layout>
  );
}
