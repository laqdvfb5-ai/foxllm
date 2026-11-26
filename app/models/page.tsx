'use client';

import { useMemo, useState } from 'react';
import './directory.css';

function ProviderLogo({ provider }: { provider: string }) {
  if (provider === 'OpenAI') {
    return <img className="providerLogo" src="/logos/openai.svg" alt="" aria-hidden="true" />;
  }

  return <span className="providerMark" aria-hidden="true">F</span>;
}

const models = [
  { name: 'GPT 5.6 Sol', isNew: true, provider: 'OpenAI', input: '$5', output: '$30', read: '—', write: '—', id: 'gpt-5.6-sol', description: 'GPT 5.6 Sol — flagship frontier reasoning model.' },
  { name: 'GPT 5.6 Terra', isNew: true, provider: 'OpenAI', input: '$2.50', output: '$15', read: '—', write: '—', id: 'gpt-5.6-terra', description: 'GPT 5.6 Terra — balanced production model.' },
  { name: 'GPT 5.6 Luna', isNew: true, provider: 'OpenAI', input: '$1', output: '$6', read: '—', write: '—', id: 'gpt-5.6-luna', description: 'GPT 5.6 Luna — fastest, most affordable model.' },
  { name: 'GPT 5.5', provider: 'OpenAI', input: '$15', output: '$75', read: '—', write: '—', id: 'gpt-5.5', description: 'GPT 5.5 reasoning model.' },
  { name: 'Claude Opus 5', isNew: true, provider: 'FoxLLM', input: '$15', output: '$75', read: '—', write: '—', id: 'claude-opus-5', description: 'Claude Opus 5 — flagship frontier reasoning model.' },
  { name: 'Claude Sonnet 5', provider: 'FoxLLM', input: '$3', output: '$15', read: '—', write: '—', id: 'claude-sonnet-5', description: 'Claude Sonnet 5 — balanced production model.' },
  { name: 'Claude Haiku 5', provider: 'FoxLLM', input: '$1', output: '$5', read: '—', write: '—', id: 'claude-haiku-5', description: 'Claude Haiku 5 — fastest, most affordable model.' },
  { name: 'GPT 5.4', provider: 'OpenAI', input: '$12', output: '$60', read: '—', write: '—', id: 'gpt-5.4', description: 'GPT 5.4 reasoning model.' },
];

export default function ModelsPage() {
  const [provider, setProvider] = useState<'All' | 'FoxLLM' | 'OpenAI'>('All');
  const [query, setQuery] = useState('');
  const filteredModels = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return models.filter((model) => {
      const matchesProvider = provider === 'All' || model.provider === provider;
      const matchesQuery = !normalizedQuery || `${model.name} ${model.provider} ${model.id} ${model.description}`.toLowerCase().includes(normalizedQuery);
      return matchesProvider && matchesQuery;
    });
  }, [provider, query]);

  const providers = ['All', 'FoxLLM', 'OpenAI'] as const;
  const maxRate = Math.max(...models.flatMap(m => [Number(m.input.slice(1)), Number(m.output.slice(1))]));
  return <main className="directory">
    <a className="dirBack" href="/">&larr; Back to home</a>
    <header className="dirHeader"><div><h1>Model <i>catalog.</i></h1><p>GPT and Claude reference rates in USD per million tokens.</p></div><div className="dirFacts"><span><b>{models.length}</b> models</span><span><b>{providers.length-1}</b> providers</span></div></header>
    <div className="dirTools"><div role="group" aria-label="Provider" className="dirFilters">{providers.map(p => <button key={p} type="button" aria-pressed={p===provider} onClick={()=>setProvider(p)}>{p}<span>{p==='All'?models.length:models.filter(m=>m.provider===p).length}</span></button>)}</div><input type="search" aria-label="Search models" placeholder="Search name or API ID" value={query} onChange={e=>setQuery(e.target.value)}/></div>
    <div className="dirLegend"><span role="status">{filteredModels.length} of {models.length} models</span><span>USD / 1M tokens</span></div>
    <div className="dirHead" aria-hidden="true"><span>Model / API ID</span><span>Provider</span><span>Input</span><span>Output</span></div>
    {filteredModels.map(m=><article className="dirRow" key={m.id}><div className="dirIdentity"><h2>{m.name}{m.isNew && <small>New</small>}</h2><code>{m.id}</code></div><div className="dirProvider"><ProviderLogo provider={m.provider}/>{m.provider}</div>{(['input','output'] as const).map(k=><div className={'dirRate '+k} key={k}><span>{k}</span><b>{m[k]}</b><i aria-hidden="true"><i style={{width:(100*Number(m[k].slice(1))/maxRate)+'%'}}/></i></div>)}</article>)}
    {!filteredModels.length&&<div className="dirEmpty"><h2>No matching models</h2><button type="button" onClick={()=>{setProvider('All');setQuery('')}}>Clear filters</button></div>}
    <footer>Cache read and write rates are not listed. <a href="/pricing/">Workspace pricing &rarr;</a></footer>
  </main>;
}
