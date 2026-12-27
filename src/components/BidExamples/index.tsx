import React, {useState} from 'react';
import Translate, {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

/** Three kinds of document, one way of answering them: the question, a draft built from past work,
 *  and where each part of the draft came from. */
const EXAMPLES = [
  {
    tab: translate({id: 'bids.ex.rfp.tab', message: 'RFP'}),
    what: translate({id: 'bids.ex.rfp.what', message: 'A request for proposals. They know what they want and are choosing who does it.'}),
    title: translate({id: 'bids.ex.rfp.title', message: 'City hall building maintenance'}),
    ask: translate({id: 'bids.ex.rfp.ask', message: 'Describe your experience maintaining public buildings.'}),
    a: translate({id: 'bids.ex.rfp.a', message: 'We have maintained city and county buildings since 2019.'}),
    b: translate({id: 'bids.ex.rfp.b', message: 'The largest, the Mill Street offices, covers 120,000 square feet, and we answer urgent calls there within two hours.'}),
    src: [
      translate({id: 'bids.ex.rfp.s1', message: 'Project list, 2025'}),
      translate({id: 'bids.ex.rfp.s2', message: 'Mill Street proposal, 2024'}),
    ],
    need: translate({id: 'bids.ex.rfp.need', message: 'Proof of insurance'}),
  },
  {
    tab: translate({id: 'bids.ex.rfi.tab', message: 'RFI'}),
    what: translate({id: 'bids.ex.rfi.what', message: 'A request for information. They are still planning and want to know who can do the work.'}),
    title: translate({id: 'bids.ex.rfi.title', message: 'IT support services'}),
    ask: translate({id: 'bids.ex.rfi.ask', message: 'What services can your company provide?'}),
    a: translate({id: 'bids.ex.rfi.a', message: 'We run help desks, manage networks and keep company data safe.'}),
    b: translate({id: 'bids.ex.rfi.b', message: 'We also train staff, most recently at three branches of the Eastside Library.'}),
    src: [
      translate({id: 'bids.ex.rfi.s1', message: 'Services sheet'}),
      translate({id: 'bids.ex.rfi.s2', message: 'Eastside Library report, 2025'}),
    ],
    need: translate({id: 'bids.ex.rfi.need', message: 'Number of employees'}),
  },
  {
    tab: translate({id: 'bids.ex.grant.tab', message: 'Grant'}),
    what: translate({id: 'bids.ex.grant.what', message: 'Funding for work you want to do. You explain the need and how you will use the money.'}),
    title: translate({id: 'bids.ex.grant.title', message: 'Job training funding'}),
    ask: translate({id: 'bids.ex.grant.ask', message: 'Who will the program serve?'}),
    a: translate({id: 'bids.ex.grant.a', message: 'The program will prepare 80 adults for jobs in the skilled trades.'}),
    b: translate({id: 'bids.ex.grant.b', message: 'Last summer’s pilot had 34 students, and 31 of them earned a certificate.'}),
    src: [
      translate({id: 'bids.ex.grant.s1', message: 'Program plan'}),
      translate({id: 'bids.ex.grant.s2', message: 'Summer pilot report, 2025'}),
    ],
    need: translate({id: 'bids.ex.grant.need', message: 'Program budget'}),
  },
];

export default function BidExamples(): React.ReactElement {
  const [at, setAt] = useState(0);
  const [src, setSrc] = useState<number | null>(null);
  const x = EXAMPLES[at];
  return (
    <div className={styles.demo}>
      <div className={styles.tabs} role="group" aria-label={translate({id: 'bids.ex.pick', message: 'Kind of document'})}>
        {EXAMPLES.map((e, i) => (
          <button key={e.tab} type="button" aria-pressed={i === at} onClick={() => { setAt(i); setSrc(null); }}>{e.tab}</button>
        ))}
      </div>
      <div className={styles.stage} aria-live="polite">
        <div className={styles.side} key={`w-${at}`}>
          <h3>{x.title}</h3>
          <p>{x.what}</p>
        </div>
        <div className={styles.sheet} key={`d-${at}`}>
          <h4><Translate id="bids.ex.askLabel">They ask</Translate></h4>
          <p className={styles.ask}>{x.ask}</p>
          <h4><Translate id="bids.ex.draftLabel">Your draft</Translate></h4>
          <p className={styles.draft}>
            <mark data-on={src === 0}>{x.a}</mark> <mark data-on={src === 1}>{x.b}</mark>
          </p>
          <div className={styles.from}>
            <span><Translate id="bids.ex.from">Taken from your files:</Translate></span>
            {x.src.map((s, i) => (
              <button key={s} type="button" aria-pressed={src === i} onClick={() => setSrc(src === i ? null : i)}
                onMouseEnter={() => setSrc(i)} onMouseLeave={() => setSrc(null)}>{s}</button>
            ))}
          </div>
          <p className={styles.need}><b><Translate id="bids.ex.need">Still needed from you:</Translate></b> {x.need}</p>
        </div>
      </div>
      <p className={styles.caption}><Translate id="bids.ex.caption">Sample documents. Every name and number is made up.</Translate></p>
    </div>
  );
}
