import React from 'react';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';

export type Question = {id: string; q: string; a: string; link?: {to: string; label: string}};
export type Group = {id: 'quotes' | 'bids' | 'account'; title: string; items: Question[]};

/** Every answer is something the app or the legal pages say today. Billing answers mirror plans.mjs
 *  in the application. */
export const FAQ: Group[] = [
  {
    id: 'quotes',
    title: translate({id: 'doors.quote.h', message: 'Quotes & proposals'}),
    items: [
      {id: 'start', q: translate({id: 'faq.start.q', message: 'What do I need to get started?'}), a: translate({id: 'faq.start.a', message: 'Your company name, your logo and a job to quote. You can start with rough notes: half-sentences and “about 18k for the first part” are fine.'})},
      {id: 'talk', q: translate({id: 'faq.talk.q', message: 'Can I talk instead of type?'}), a: translate({id: 'faq.talk.a', message: 'Yes. Press the microphone and describe the job. It works on your phone, with nothing to install.'})},
      {id: 'price', q: translate({id: 'faq.price.q', message: 'Does it set my prices?'}), a: translate({id: 'faq.price.a', message: 'No. You set the price. Deal Desk puts your numbers in the right place and adds them up. Check every figure before you send it.'})},
      {id: 'branding', q: translate({id: 'pricing.faq.branding.q', message: 'Do proposals carry my branding?'}), a: translate({id: 'faq.branding.a', message: 'Yes, on every plan, including Free. Your logo, colors and terms are on the document and on the email that delivers it.'})},
      {id: 'sign', q: translate({id: 'faq.sign.q', message: 'How does my customer sign?'}), a: translate({id: 'faq.sign.a', message: 'In person, on your phone or tablet. Or by email: they get a private link that works once and lasts 72 hours. They don’t need an account.'})},
      {id: 'legal', q: translate({id: 'faq.legal.q', message: 'How strong is the signature?'}), a: translate({id: 'faq.legal.a', message: 'Each signed document records who signed, when, and how they were identified, and any later change can be detected. For a very large deal, or one you expect to be disputed, use a neutral e-signature service and ask a lawyer.'}), link: {to: '/help/signing', label: translate({id: 'faq.legal.link', message: 'How signing works'})}},
      {id: 'folders', q: translate({id: 'faq.folders.q', message: 'Where do my old quotes go?'}), a: translate({id: 'faq.folders.a', message: 'Into a folder for each client, with earlier versions. On Pro and Team, signed documents can also be saved to your SharePoint, OneDrive or Google Drive.'})},
      {id: 'spanish', q: translate({id: 'faq.spanish.q', message: 'Can I send a quote in Spanish?'}), a: translate({id: 'faq.spanish.a', message: 'Yes. Every plan can make documents in English or Spanish.'})},
    ],
  },
  {
    id: 'bids',
    title: translate({id: 'rfp.meta.title2', message: 'RFPs, RFIs & grants'}),
    items: [
      {id: 'words', q: translate({id: 'faq.words.q', message: 'What are RFPs and RFIs?'}), a: translate({id: 'faq.words.a', message: 'An RFP is a request for proposals: a buyer describes a job and asks companies to bid. An RFI is a request for information: the buyer is still planning and wants to know who could do it.'})},
      {id: 'where', q: translate({id: 'faq.where.q', message: 'Where does Deal Desk look for opportunities?'}), a: translate({id: 'faq.where.a', message: 'SAM.gov, federal contracts coming up for rebid, and Texas state bids. You can also turn on Grants.gov, GoColosseum and the Defense Innovation Unit, and forward alerts from any other site.'})},
      {id: 'fit', q: translate({id: 'faq.fit.q', message: 'How does it know what fits my company?'}), a: translate({id: 'faq.fit.a', message: 'It compares each posting with the work you say you do and the documents you’ve added. It looks at meaning, so a posting that uses different words can still reach you. Each match tells you why it was picked.'})},
      {id: 'grants', q: translate({id: 'faq.grants.q', message: 'Can it help with grants?'}), a: translate({id: 'faq.grants.a', message: 'Yes. Turn on Grants.gov to see federal grants that businesses can apply for, then draft your answers the same way you would for a bid. You can also upload a grant application you found yourself.'})},
      {id: 'voice', q: translate({id: 'faq.voice.q', message: 'Will it sound like AI wrote it?'}), a: translate({id: 'faq.voice.a', message: 'It drafts from your own past proposals and what you’ve told it, then points out filler, vague claims and big words with nothing behind them. You can edit every line.'})},
      {id: 'invent', q: translate({id: 'faq.invent.q', message: 'What if it doesn’t know something?'}), a: translate({id: 'faq.invent.a', message: 'It marks the gap and asks you. Your answer is saved for next time. Drafts can still be wrong, so read each one before it goes out.'})},
      {id: 'remind', q: translate({id: 'faq.remind.q', message: 'Will it remind me about deadlines?'}), a: translate({id: 'faq.remind.a', message: 'Yes, by email: 14, 7, 3 and 1 day before the due date, and the morning it’s due. If the date in the document isn’t clear, Deal Desk asks you to set it.'})},
      {id: 'submit', q: translate({id: 'faq.submit.q', message: 'Does it submit the bid for me?'}), a: translate({id: 'faq.submit.a', message: 'No. You download the finished response and send it the way the buyer asks. Then mark it submitted, and Deal Desk keeps a copy of what you sent.'})},
      {id: 'files', q: translate({id: 'faq.files.q', message: 'What kinds of files can I upload?'}), a: translate({id: 'faq.files.a', message: 'PDF and Word files, or pasted text, up to about 100 pages.'})},
      {id: 'secret', q: translate({id: 'faq.secret.q', message: 'Can I use it for classified or controlled work?'}), a: translate({id: 'faq.secret.a', message: 'No. Please don’t upload classified information, controlled unclassified information (CUI), or anything under ITAR or EAR export rules.'}), link: {to: '/security', label: translate({id: 'faq.security.link', message: 'Read about security'})}},
    ],
  },
  {
    id: 'account',
    title: translate({id: 'faq.group.account', message: 'Account, billing & privacy'}),
    items: [
      {id: 'card', q: translate({id: 'faq.card.q', message: 'Is it really free to start?'}), a: translate({id: 'faq.card.a', message: 'Yes. Drafting is free, and you can send three deals a month without a credit card.'}), link: {to: '/pricing', label: translate({id: 'common.cta.seePricing', message: 'See pricing'})}},
      {id: 'counts', q: translate({id: 'pricing.faq.counts.q', message: 'What counts as a sent deal?'}), a: translate({id: 'faq.counts.a', message: 'A quote, proposal or contract counts when you send it out for signature, or mark it sent or signed. Drafts and changes are free, and sending the same one again doesn’t count twice.'})},
      {id: 'over', q: translate({id: 'pricing.faq.over.q', message: 'What happens if I go over my included deals?'}), a: translate({id: 'faq.over.a', message: 'On a paid plan, nothing stops working. Each extra deal goes on your next invoice: $0.50 on Starter, $0.25 on Pro or $0.10 on Team. On Free, you choose a plan to keep sending.'})},
      {id: 'cancel', q: translate({id: 'faq.cancel.q', message: 'Can I cancel or change plans?'}), a: translate({id: 'faq.cancel.a', message: 'Any time, with no fee. If you cancel or move down, your current plan runs to the end of the month you paid for. Moving up starts right away.'})},
      {id: 'own', q: translate({id: 'faq.own.q', message: 'Who owns what I put in?'}), a: translate({id: 'faq.own.a', message: 'You do. We use it only to run Deal Desk for you. We don’t sell it, and we don’t train AI on it.'}), link: {to: '/legal/privacy', label: translate({id: 'faq.privacy.link', message: 'Privacy policy'})}},
      {id: 'safe', q: translate({id: 'faq.safe.q', message: 'Where is my information kept?'}), a: translate({id: 'faq.safe.a', message: 'In the United States, on Amazon Web Services. It’s encrypted when it’s stored and when it travels.'}), link: {to: '/security', label: translate({id: 'faq.security.link', message: 'Read about security'})}},
      {id: 'agent', q: translate({id: 'faq.agent.q', message: 'Does it work with my AI assistant?'}), a: translate({id: 'faq.agent.a', message: 'On every paid plan. Connect an assistant such as Claude, and ask it for a proposal in plain words.'}), link: {to: '/agents', label: translate({id: 'common.cta.seeHowItWorks', message: 'See how it works'})}},
      {id: 'lucenia', q: translate({id: 'faq.lucenia.q', message: 'What does “Powered by Lucenia” mean?'}), a: translate({id: 'faq.lucenia.a', message: 'Lucenia is a separate company. It makes the search technology Deal Desk uses to find the right passage in your documents.'}), link: {to: 'https://lucenia.io', label: 'lucenia.io'}},
    ],
  },
];

export const MoreLink = ({item}: {item: Question}) => (item.link ? <Link to={item.link.to}>{item.link.label}</Link> : null);
