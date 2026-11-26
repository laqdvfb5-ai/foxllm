'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

const pages = ['Models', 'Pricing', 'FAQ', 'Docs'];

export default function SiteNav() {
  const path = usePathname().replace(/\/$/, '');
  if (!pages.some(label => path === '/' + label.toLowerCase())) return null;

  return <header className="siteHeader"><nav className="siteNav" aria-label="Main navigation">
    <Link className="siteBrand" href="/" aria-label="FoxLLM home">FoxLLM</Link>
    <div className="siteLinks">{pages.map(label => {
      const href = '/' + label.toLowerCase();
      return <Link key={href} href={href + '/'} aria-current={path === href ? 'page' : undefined}>{label}</Link>;
    })}</div>
  </nav></header>;
}
