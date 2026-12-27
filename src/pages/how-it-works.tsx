import React from 'react';
import {Redirect} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';

/** How it works now lives on each side's own page. Links already out in the world land on quotes. */
export default function HowItWorks(): React.ReactElement {
  const to = useBaseUrl('/quotes');
  return (
    <>
      <Head>
        <meta httpEquiv="refresh" content={`0; url=${to}`} />
        <link rel="canonical" href={`https://dealdesk.studio${to}`} />
      </Head>
      <Redirect to={to} />
    </>
  );
}
