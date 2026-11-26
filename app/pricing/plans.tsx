'use client';

import { useState } from 'react';

const plans = [
  { name: 'Explorer', audience: 'For first experiments', price: 0, features: ['1 personal workspace', '100 prompts per month', '7-day project history'], href: '/models/', action: 'Explore models' },
  { name: 'Studio', audience: 'For independent builders', price: 20, features: ['5 personal workspaces', '3,000 prompts per month', '90-day project history'], href: '/docs/#evaluation', action: 'Read the evaluation guide' },
  { name: 'Collective', audience: 'For small teams', price: 60, features: ['Shared workspace for 5 people', '12,000 pooled prompts per month', '1-year project history'], href: '/docs/#cost-estimate', action: 'Estimate team usage' },
];

function Print({ index }: { index: number }) {
  return <svg className="planPrint" viewBox="0 0 320 65" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" strokeWidth="1.15">{Array.from({length: 30}, (_,i) => {
    const x=i*7;
    const d=index===0 ? `M ${-100+x},78 Q ${60+x},61 ${82+x},-14 T ${238+x},-20` : index===1 ? `M -12,${51+i*2} C 65,${65+i*3} 100,${-65+i*2} 170,${8+i*1.6} S 265,${98-i} 344,${-38+i*2}` : `M ${-55+x},80 L ${48+x},-12 L ${132+x},76 L ${209+x},-8`;
    return <path key={i} d={d}/>;
  })}</g></svg>;
}

export default function Plans() {
  const [annual,setAnnual] = useState(false);
  return <section aria-label="Workspace plans"><div className="planBar"><h2>Workspace plans</h2><div className="planSwitch" role="group" aria-label="Billing period">{['Monthly','Yearly'].map((label,i)=><button key={label} type="button" aria-pressed={annual===Boolean(i)} onClick={()=>setAnnual(Boolean(i))}>{label}{i===1 && <small>-20%</small>}</button>)}</div></div>
    <div className="planGrid">{plans.map((p,i)=>{const rate=annual?p.price*0.8:p.price;return <article className={'planCard plan'+i} key={p.name}><Print index={i}/><div className="planInner"><small>{p.audience}</small><h3>{p.name}</h3><div className="planRate"><b>${rate}</b> / month</div><p className="planBill">{!p.price?'Always free':annual?`$${rate*12} billed yearly`:'Billed monthly'}</p><ul>{p.features.map(f=><li key={f}>{f}</li>)}</ul><a href={p.href}>{p.action} <span aria-hidden="true">&rarr;</span></a></div></article>})}</div><p className="priceDemo">Illustrative plans in USD. No checkout or payment is available.</p></section>;
}
