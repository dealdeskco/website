import React from 'react';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import Signature from '../Signature';
import s from '@site/src/css/site.module.css';

const SIGNUP = 'https://app.dealdesk.studio/login?signup=1';

/** Every page ends the way the product does: with a signature. */
export default function Closing({title, note, signature = true}: {title: React.ReactNode; note: string; signature?: boolean}): React.ReactElement {
  return (
    <section className={s.close}>
      <div className={`${s.wrap} ${signature ? s.closeGrid : ''}`}>
        <div>
          <h2 className={s.h2}>{title}</h2>
          <p className={s.p}>{note}</p>
          <div className={`${s.actions} ${s.left}`}>
            <Link className={s.go} to={SIGNUP}><Translate id="common.cta.startFree">Start free</Translate></Link>
            <Link className={s.quiet} to="/contact"><Translate id="common.cta.talkToUs">Talk to us</Translate></Link>
          </div>
        </div>
        {signature && <Signature />}
      </div>
    </section>
  );
}
