import React, {useMemo, useState} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Translate, {translate} from '@docusaurus/Translate';
import {FAQ, MoreLink} from '@site/src/data/faq';
import Closing from '@site/src/components/Closing';
import s from '@site/src/css/site.module.css';
import own from './faq.module.css';

// Accents are ignored, so "cotizacion" finds "cotización".
const plain = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export default function Faq(): React.ReactElement {
  const [find, setFind] = useState('');
  const words = useMemo(() => plain(find).split(/\s+/).filter(Boolean), [find]);
  const groups = FAQ.map((g) => ({...g, items: g.items.filter((i) => words.every((w) => plain(`${i.q} ${i.a}`).includes(w)))})).filter((g) => g.items.length);
  const count = groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <Layout
      title={translate({id: 'faq.meta.title', message: 'Questions and answers'})}
      description={translate({id: 'faq.meta.description', message: 'Quotes, signatures, bids, grants, billing and privacy: answers about Deal Desk in plain words.'})}>
      <Head>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ.flatMap((g) => g.items).map((i) => ({'@type': 'Question', name: i.q, acceptedAnswer: {'@type': 'Answer', text: i.a}})),
          })}
        </script>
      </Head>
      <main className={s.berry}>
        <header className={s.hero}>
          <div className={s.narrow}>
            <h1 className={s.h1}><Translate id="faq.h1">How can we help?</Translate></h1>
            <input className={own.find} type="search" value={find} onChange={(e) => setFind(e.target.value)}
              aria-label={translate({id: 'faq.search', message: 'Search the questions'})}
              placeholder={translate({id: 'faq.placeholder', message: 'Try “signature” or “grants”'})} />
            <p className={own.count} role="status">
              {words.length > 0 && (count === 1
                ? translate({id: 'faq.count.one', message: '1 answer'})
                : translate({id: 'faq.count.n', message: '{n} answers'}, {n: String(count)}))}
            </p>
          </div>
        </header>
        <div className={`${s.narrow} ${own.groups}`}>
          {groups.map((g) => (
            <section key={g.id} id={g.id} className={g.id === 'bids' ? s.evergreen : s.berry}>
              <h2 className={own.group}>{g.title}</h2>
              {g.items.map((i) => (
                <details key={`${i.id}-${words.length > 0}`} id={i.id} className={own.item} open={words.length > 0 && count <= 4}>
                  <summary>{i.q}</summary>
                  <p>{i.a} <MoreLink item={i} /></p>
                </details>
              ))}
            </section>
          ))}
          {count === 0 && (
            <p className={own.none}>
              <Translate id="faq.none">No answer has those words.</Translate>{' '}
              <button type="button" onClick={() => setFind('')}><Translate id="faq.clear">Show every question</Translate></button>{' '}
              <Translate id="faq.or">or</Translate>{' '}
              <Link to="/contact"><Translate id="faq.ask">ask us directly</Translate></Link>
            </p>
          )}
        </div>
        <Closing signature={false}
          title={translate({id: 'faq.close.h', message: 'Didn’t find it?'})}
          note={translate({id: 'story.close.p', message: 'We read every message, and a person writes back.'})} />
      </main>
    </Layout>
  );
}
