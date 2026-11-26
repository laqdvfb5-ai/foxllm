import Plans from './plans';
import './pricing.css';

export const metadata = { title: 'Plans & pricing | FoxLLM', description: 'Compare illustrative FoxLLM workspace plans and annual rates.' };

export default function Pricing() {
  return <main className="pricing">
    <header className="priceIntro"><h1>Plans &amp; pricing</h1><p>A workspace for your first experiment, your daily practice, or your whole team.</p></header>
    <Plans />
    <section className="apiRates" id="api"><div><h2>Looking for API rates?</h2><p>Token pricing is separate from workspace plans. Compare input and output rates by model.</p></div><a href="/models/">View model pricing <span aria-hidden="true">&rarr;</span></a></section>
  </main>;
}
