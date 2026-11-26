import type { ReactNode } from 'react';
import './reader.css';

type Chapter = { id: string; title: string; body: ReactNode };

export default function Reader({ page, intro, chapters }: { page: 'FAQ' | 'Docs'; intro: string; chapters: Chapter[] }) {
  const faq = page === 'FAQ';
  return <div className={'reader ' + (faq ? 'readerFaq' : 'readerDocs')}>
    <main><header className="readerTitle"><span>FoxLLM Library / {faq ? 'Reference' : 'Field guide'}</span><h1>{faq ? <>Frequently asked <i>questions.</i></> : <>Model <i>handbook.</i></>}</h1><p>{intro}</p></header>
    <div className="readerBody"><aside><nav aria-label="On this page"><strong>{faq ? 'Browse by topic' : 'In this guide'}</strong>{chapters.map((c,i) => <a key={c.id} href={'#'+c.id}><small>0{i+1}</small>{c.title}<span aria-hidden="true">{faq ? '\u2193' : '\u2192'}</span></a>)}</nav></aside>
    <article>{chapters.map((c,i) => <section key={c.id} id={c.id}><div className="chapterHeading"><small>0{i+1}</small><h2>{c.title}</h2></div>{c.body}</section>)}<footer><a href={page === 'FAQ' ? '/docs/' : '/faq/'}>{page === 'FAQ' ? 'Read the documentation' : 'Browse frequently asked questions'} &rarr;</a></footer></article></div></main>
  </div>;
}
