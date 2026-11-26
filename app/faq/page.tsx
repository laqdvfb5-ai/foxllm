import Reader from '../../components/Reader';

export const metadata = { title: 'Frequently asked questions | FoxLLM' };

const groups = [
  {id:'catalog', title:'The catalog', questions:[
    ['What can I do with FoxLLM?', 'Browse model profiles, compare reference prices, and find the identifier for a model. The public catalog is a reference, not a chat interface.'],
    ['Do I need an account?', 'No. The catalog, documentation, and price examples are open to browse without signing in.'],
    ['Can I send a prompt from this website?', 'No. The public pages do not issue API keys or run inference. You can explore the models here without sending a prompt to a provider.']]},
  {id:'models', title:'Choosing a model', questions:[
    ['Which model should I start with?', 'For short, repetitive tasks such as classifying support tickets, start with a lower-cost model. Compare it with a reasoning model on a few difficult examples before switching.'],
    ['Why does a model have both a name and an API ID?', 'The display name is for readers. The API ID is the exact catalog identifier, handy when recording which model you compared.'],
    ['Why did my search return no models?', 'Search and provider filters work together. Select All and try part of the model name or ID instead.']]},
  {id:'pricing', title:'Understanding prices', questions:[
    ['What does USD / 1M tokens mean?', 'Each rate is in US dollars per million tokens. Input covers the text sent to the model; output covers the text it generates. Calculate the two separately and add them together.'],
    ['Does a dash mean caching is free?', 'No. A dash means the catalog does not list a rate for that field. Do not treat it as zero in a budget.'],
    ['Are the listed prices a quote?', 'No. They are reference values for comparing entries, not a live invoice or a commitment from a provider.']]}
];

export default function FAQ(){return <Reader page="FAQ" intro="Answers about the model catalog, reference pricing, and what you can do without an account." chapters={groups.map(g=>({...g,body:g.questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}))}/>;}
