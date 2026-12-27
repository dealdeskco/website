import React from 'react';
import Translate from '@docusaurus/Translate';
import useInView from '../useInView';
import styles from './styles.module.css';

/** The signature that closes a page: it draws itself once, when it is reached. */
export default function Signature(): React.ReactElement {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div className={styles.well} ref={ref} data-signed={seen}>
      <svg className={styles.ink} viewBox="0 0 290 74" aria-hidden="true">
        <path pathLength={1} d="M10 60c14-28 23-40 30-39s4 22-3 33c-6 10-13 7-11-6 3-20 21-39 34-39 10 0 10 10 4 20-5 9-14 14-18 10-5-5 3-14 14-18 18-6 30 2 38 2 6 0 10-3 14-9 3-5 8-5 9 2 1 8-3 16-8 20-4 4-8 2-7-4 2-9 13-19 26-19 11 0 15 7 21 7 9 0 14-6 22-6 7 0 7 9 15 10 16 2 40-8 72-14" />
      </svg>
      <div className={styles.line} />
      <div className={styles.cap}><Translate id="site.signature.caption">Your customer signs here</Translate></div>
    </div>
  );
}
