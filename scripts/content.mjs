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

// Hero card on github.com/sponsors/Jayanth-reflex. Cost and hours are from amd-hackathon-2026/docs/JOURNEY.md.
export const sponsor = {
  headline: ['Open models on one GPU.', 'Tools that stay on your machine.'],
  stats: [
    { value: '~$50', label: 'to fine-tune a 35B' },
    { value: '0', label: 'bytes uploaded by fpr' },
  ],
};
