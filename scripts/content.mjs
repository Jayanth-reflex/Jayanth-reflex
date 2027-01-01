// Hand-written copy for the cards. Numbers come from the resume; keep them in sync with it.

export const hero = {
  name: 'Jayanth Reddy',
  role: 'Senior GenAI and backend engineer',
  headline: 'I ship LLM systems that hold up in production.',
  proof: 'RAG for millions of users. 80% lower model spend. 60% fewer hallucinations.',
  status: 'Open to senior and staff roles',
  place: 'Hyderabad, remote or relocation',
};

export const impact = [
  { cut: 80, label: 'Third-party model spend', context: 'Fine-tuned small language model' },
  { cut: 60, label: 'Agent hallucinations', context: 'LangGraph, prompt templates, systematic evals' },
  { cut: 60, label: 'Time to complete an application', context: 'AWS Bedrock RAG, millions of users' },
  { cut: 90, label: 'Manual candidate screening', context: 'Hackathon-winning agent, 1M+ records' },
  { cut: 60, label: 'API security incidents', context: 'Azure API Management, OAuth2, JWT' },
  { cut: 35, label: 'Database response time', context: 'MySQL tuning with JPA and Hibernate' },
];

// Case studies, in reading order. A case with `pr` takes its stars and merge date from live GitHub data.
// `figure` names a drawing in cards/figures.mjs.
export const cases = [
  {
    slug: 'amd-hackathon-2026',
    kind: 'LLM fine-tune',
    url: 'https://github.com/Jayanth-reflex/amd-hackathon-2026',
    concept: 'A 35B model, tuned solo in 48 hours',
    challenge: 'Take Qwen3.6-35B-A3B from raw data to release on a single AMD MI300X.',
    build: 'LoRA, merge and abliteration in PyTorch on ROCm, with Llama Guard 3 at the app layer.',
    result: (d) => `9 GGUF quants shipped. ${d.downloads} downloads across my Hugging Face models.`,
    figure: 'loss',
    caption: 'Training loss by step, logged by W&B (log scale)',
  },
  {
    slug: 'lastbite-swiggy-mcp',
    kind: 'Agent and MCP',
    url: 'https://github.com/Jayanth-reflex/lastbite-swiggy-mcp',
    concept: 'An agent that asks before it spends',
    challenge: 'Order food in plain English, without a misread request turning into a real order.',
    build: "LangGraph builds the cart over Swiggy's MCP server, in TypeScript and Next.js with Redis.",
    result: () => 'Three human gates and a 30-second grace timer before every order.',
    figure: 'gates',
    caption: 'The path every order takes',
  },
  {
    slug: 'haystack-12988',
    kind: 'Open source, merged',
    pr: 'deepset-ai/haystack#12988',
    concept: 'Links that survive document parsing',
    challenge: "Haystack's Word converter dropped the address of any link inside a table cell.",
    build: 'I fixed DOCXToDocument so every cell keeps its links.',
    result: (d) => `Merged ${d.merged} into deepset-ai/haystack, ${d.stars} stars.`,
    figure: 'links',
    caption: 'Example table cell, before and after',
  },
  {
    slug: 'laya-624',
    kind: 'Open source, merged',
    pr: 'NandhaKishorM/laya#624',
    concept: 'No small packet left waiting',
    challenge: 'By default, TCP can hold small writes back to batch them together.',
    build: "I set TCP_NODELAY on every connection laya's server accepts.",
    result: (d) => `Merged ${d.merged} into NandhaKishorM/laya, ${d.stars} stars.`,
    figure: 'packets',
    caption: 'How it works, not a benchmark',
  },
];

// The career in three chapters. Full history lives in the resume.
export const path = [
  {
    when: 'Feb 2022',
    title: 'Made services scale',
    text: '4 Spring Boot microservices for 50,000+ concurrent users, and 60% fewer API security incidents.',
    role: 'Software Engineer',
  },
  {
    when: 'Sep 2025',
    title: 'Put LLMs in production',
    text: 'RAG on AWS Bedrock for millions of users, and a fine-tuned model that cut third-party spend by 80%.',
    role: 'Senior Developer',
  },
  {
    when: 'Jul 2026, now',
    title: 'Keeping agents honest',
    text: 'Governance and evaluation for AI agents at scale, with 20+ developers trained along the way.',
    role: 'Senior Software Engineer',
  },
];

// Ordered the way a request travels: from the interface down to the platform it runs on.
export const stack = [
  { label: 'Interface', role: 'what people touch', items: ['React', 'Next.js', 'TypeScript', 'dashboards', 'data viz'], core: ['React', 'Next.js'] },
  { label: 'Agents', role: 'what decides', items: ['LangGraph', 'tool calling', 'MCP', 'human-in-the-loop', 'LLM-as-judge'], core: ['LangGraph', 'LLM-as-judge'] },
  { label: 'Retrieval', role: 'what it knows', items: ['RAG', 'embeddings', 'vector search', 'semantic search', 'prompt engineering'], core: ['RAG', 'vector search'] },
  { label: 'Models', role: 'what it thinks with', items: ['PyTorch', 'Transformers', 'PEFT / LoRA', 'quantization', 'vLLM', 'Weights & Biases'], core: ['PyTorch', 'PEFT / LoRA', 'vLLM'] },
  { label: 'Safety', role: 'what it must not do', items: ['guardrails', 'Llama Guard', 'Responsible AI', 'RBAC', 'OAuth2 / JWT', 'CSP', 'HSTS'], core: ['guardrails', 'Llama Guard'] },
  { label: 'Services', role: 'what does the work', items: ['Python', 'FastAPI', 'Java', 'Spring Boot', 'Kafka', 'REST', 'SOAP', 'microservices'], core: ['Python', 'FastAPI', 'Java', 'Spring Boot'] },
  { label: 'Data', role: 'what it remembers', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Redis', 'ETL pipelines'], core: ['PostgreSQL', 'MongoDB'] },
  { label: 'Platform', role: 'where it runs', items: ['AWS Bedrock', 'Azure', 'Docker', 'Kubernetes', 'GitHub Actions', 'Jenkins', 'Splunk', 'New Relic'], core: ['AWS Bedrock', 'Docker', 'Kubernetes'] },
];

export const contact = {
  headline: 'Building AI that has to hold up?',
  text: "Email me. I'm open to senior and staff roles, and I reply within 24 hours.",
};

// Everything between the cards. **Stars** mark the phrases to read first.
export const headings = {
  now: 'Now',
  impact: 'Impact',
  work: 'Selected work',
  path: 'The path',
  stack: 'Stack',
  activity: 'Activity',
  talk: "Let's talk",
};

export const prose = {
  now: 'I design governance workflows that observe and evaluate AI agents at scale, including an LLM-as-judge proof of concept that evaluates **10+ agentic workflows**. Outside work I fine-tune open models and send fixes upstream to the tools I use.',
  impact: "Each bar is what's left of the old number. At scale: **50,000+ concurrent users**, dashboards over **25+ APIs**, **90%+ test coverage**, **35+ engineers trained**.",
  work: 'Two systems I built end to end, and two fixes merged upstream. **Open any panel for the code.**',
  upstream: '**Also upstream**',
  activity: 'Automated data-refresh commits are excluded.',
  talk: '**LLM engineering, AI platforms or backend infrastructure.** Hyderabad, remote or relocation.',
};

export const email = 'jayanth.sde.fsd@gmail.com';
export const buttons = {
  email: { text: 'Email me', icon: 'mail', url: `mailto:${email}`, primary: true, full: true },
  resume: { text: 'Resume', icon: 'file', url: 'https://jayanth-sde.vercel.app/Jayanth_4YearsExp_GenAI_Engineer_Resume.pdf' },
  linkedin: { text: 'LinkedIn', icon: 'linkedin', url: 'https://linkedin.com/in/jayanth-sde' },
  portfolio: { text: 'Portfolio', icon: 'globe', url: 'https://jayanth-sde.vercel.app' },
  huggingface: { text: 'Hugging Face', icon: 'model', url: 'https://huggingface.co/Reflex-jr' },
  demo: { text: 'Try the agent', icon: 'play', url: 'https://swiggy-mcp.vercel.app', full: true },
  models: { text: 'Get the models', icon: 'model', url: 'https://huggingface.co/Reflex-jr', full: true },
  sponsor: { text: 'Sponsor my open source work', icon: 'heart', url: 'https://github.com/sponsors/Jayanth-reflex', full: true },
};

export const moreProjects = [
  {
    name: 'domain-flipper-agent',
    meta: 'Multi-agent',
    text: 'LangGraph agents read trends, generate and value domain names, check trademarks and availability, then wait for a human to approve. Python, Claude API, FastMCP, Postgres.',
  },
  {
    name: 'file-password-remover',
    meta: 'Local-first tool',
    text: 'Strips passwords from PDF, Office, ZIP and 7-Zip files you own, entirely offline, and re-opens every output to verify it. Building it surfaced the py7zr hang above.',
  },
  {
    name: 'global-health-radar',
    meta: 'Microservices',
    text: 'A worldwide disease tracker. Spring Boot services behind a JWT gateway, with a transactional outbox, PostGIS and two levels of caching, all on free hosting.',
  },
  {
    name: 'reflex-whoop',
    meta: 'iOS',
    text: 'Syncs the WHOOP API and reads live heart rate from the band over read-only Bluetooth. Swift, SwiftUI, Core Bluetooth, GRDB.',
  },
];

// Hero card on github.com/sponsors/Jayanth-reflex. Cost and hours are from amd-hackathon-2026/docs/JOURNEY.md.
export const sponsor = {
  headline: ['Open models on one GPU.', 'Tools that stay on your machine.'],
  stats: [
    { value: '~$50', label: 'to fine-tune a 35B' },
    { value: '0', label: 'bytes uploaded by fpr' },
  ],
};
