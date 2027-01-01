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
  { value: '−80%', label: 'Third-party model spend', context: 'Fine-tuned small language model' },
  { value: '−60%', label: 'Agent hallucinations', context: 'LangGraph, prompt templates, systematic evals' },
  { value: '−60%', label: 'Time to complete an application', context: 'AWS Bedrock RAG, millions of users' },
  { value: '−90%', label: 'Manual candidate screening', context: 'Hackathon-winning agent, 1M+ records' },
  { value: '−60%', label: 'API security incidents', context: 'Azure API Management, OAuth2 and JWT' },
  { value: '−35%', label: 'Database response time', context: 'MySQL tuning with JPA and Hibernate' },
];

// Case studies, in reading order. A case with `pr` takes its stars and merge date from live GitHub data.
export const cases = [
  {
    slug: 'amd-hackathon-2026',
    kind: 'LLM fine-tune',
    url: 'https://github.com/Jayanth-reflex/amd-hackathon-2026',
    concept: 'A 35B open model, fine-tuned on one GPU',
    challenge: 'Take Qwen3.6-35B-A3B from data to release, solo, on a single AMD MI300X.',
    build: 'LoRA, merge and abliteration in PyTorch on ROCm. Llama Guard 3 handles safety at the app layer.',
    result: (d) => `Shipped as a 9-quant GGUF ladder. ${d.downloads} downloads across my Hugging Face models.`,
    metric: () => ['48h', 'solo, one MI300X'],
  },
  {
    slug: 'lastbite-swiggy-mcp',
    kind: 'Agent and MCP',
    url: 'https://github.com/Jayanth-reflex/lastbite-swiggy-mcp',
    concept: 'Order food in plain English, confirm before it pays',
    challenge: 'An agent that spends real money must not act on a misread request.',
    build: "LangGraph builds the cart over Swiggy's MCP server. TypeScript, Next.js and Redis around it.",
    result: () => 'Live demo. Three confirmations and a 30-second grace timer come before any order.',
    metric: () => ['3', 'human confirmation gates'],
  },
  {
    slug: 'haystack-12988',
    kind: 'Open source, merged',
    pr: 'deepset-ai/haystack#12988',
    concept: 'Links that survive document parsing',
    challenge: "Hyperlink addresses inside Word table cells were lost in Haystack's DOCX converter.",
    build: 'Fixed DOCXToDocument so table cells keep every link address.',
    result: (d) => `Merged upstream on ${d.merged}.`,
    metric: (d) => [d.stars, 'stars on deepset-ai/haystack'],
  },
  {
    slug: 'laya-624',
    kind: 'Open source, merged',
    pr: 'NandhaKishorM/laya#624',
    concept: 'No small packets left waiting',
    challenge: 'Without TCP_NODELAY, TCP can hold back small writes to batch them.',
    build: "Set TCP_NODELAY on every connection laya's server accepts.",
    result: (d) => `Merged upstream on ${d.merged}.`,
    metric: (d) => [d.stars, 'stars on NandhaKishorM/laya'],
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
