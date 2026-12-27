import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Translate, {translate} from '@docusaurus/Translate';
import Mark from '@site/src/components/Mark';
import Closing from '@site/src/components/Closing';
import {FOUNDER_PHOTOS} from '@site/src/data/founder';
import s from '@site/src/css/site.module.css';
import own from './our-story.module.css';

function Photo({src, alt, className}: {src: string; alt: string; className?: string}) {
  return <img src={useBaseUrl(src)} alt={alt} className={className} loading="lazy" />;
}

export default function OurStory(): React.ReactElement {
  const [main, second] = FOUNDER_PHOTOS;
  return (
    <Layout
      title={translate({id: 'story.meta.title', message: 'Our story'})}
      description={translate({id: 'story.meta.description', message: 'Why we built Deal Desk, and the people it is for.'})}>
      <main className={s.berry}>
        <header className={s.hero}>
          <div className={s.wrap}>
            <h1 className={s.h1}>
              <Translate id="story.h1.a">You already did the hard part.</Translate>{' '}
              <em><Translate id="story.h1.b">The typing shouldn’t take longer.</Translate></em>
            </h1>
          </div>
        </header>

        <section className={own.founder} data-photos={FOUNDER_PHOTOS.length > 0}>
          <div className={own.inner}>
            {main && (
              <div className={own.photos}>
                <Photo {...main} className={own.main} />
                {second && <Photo {...second} className={own.second} />}
              </div>
            )}
            <div className={own.words}>
              <p className={own.lead}><Translate id="story.p1">Ask anyone who quotes work for a living where the time goes. They won’t say it’s deciding the price. They settled that standing in the customer’s garden.</Translate></p>
              <p className={s.p}><Translate id="story.p2">It’s the two hours after. Opening last quarter’s proposal. Deleting the old customer’s name. Typing up notes that made sense at the time.</Translate></p>
              <p className={s.p}><Translate id="story.p3">By then it’s Friday, and a customer who was ready to say yes on Tuesday has had three days to call someone else.</Translate></p>
              <p className={s.p}><Translate id="story.p4">So we built a desk that starts with what you already have, and gives you back the evening.</Translate></p>
              <p className={own.by}>
                <b>Maria Carrero</b>
                <span><Translate id="story.role">Co-founder and CEO</Translate></span>
              </p>
            </div>
          </div>
        </section>

        <section className={s.section}>
          <div className={`${s.wrap} ${s.split}`}>
            <div className={own.markWell}><Mark /></div>
            <div>
              <h2 className={s.h2}><Translate id="story.mark.h">Two sides, one desk</Translate></h2>
              <p className={s.p}>
                <Translate id="story.mark.p">Berry is for the clients you have. Navy is for the contracts you want. Most businesses need both, so our logo is both halves of one D.</Translate>
              </p>
              <div className={`${s.actions} ${s.left}`}>
                <Link className={s.quiet} to="/quotes"><Translate id="doors.quote.h">Quotes & proposals</Translate></Link>
                <Link className={s.quiet} to="/rfp"><Translate id="doors.bid.h">RFPs, RFIs & grants</Translate></Link>
              </div>
            </div>
          </div>
        </section>

        <Closing
          signature={false}
          title={translate({id: 'story.close.h', message: 'Tell us about your work.'})}
          note={translate({id: 'story.close.p', message: 'We read every message, and a person writes back.'})}
        />
      </main>
    </Layout>
  );
}
