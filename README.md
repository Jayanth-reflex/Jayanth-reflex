<a href="https://jayanth-sde.vercel.app"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/hero-mobile-dark.svg"><source media="(max-width: 600px)" srcset="assets/hero-mobile-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/hero-desktop-dark.svg"><img alt="Jayanth Reddy, senior GenAI and backend engineer. I ship LLM systems that hold up in production. RAG for millions of users, 80% lower model spend, 60% fewer hallucinations. Open to senior and staff roles. Hyderabad, remote or relocation." src="assets/hero-desktop-light.svg" width="100%"></picture></a>

<p align="center">
  <a href="mailto:jayanth.sde.fsd@gmail.com"><b>Email me</b></a> &emsp;
  <a href="https://jayanth-sde.vercel.app/Jayanth_4YearsExp_GenAI_Engineer_Resume.pdf"><b>Resume</b></a> &emsp;
  <a href="https://linkedin.com/in/jayanth-sde"><b>LinkedIn</b></a> &emsp;
  <a href="https://jayanth-sde.vercel.app"><b>Portfolio</b></a> &emsp;
  <a href="https://huggingface.co/Reflex-jr"><b>Hugging Face</b></a>
</p>

## Now

I design governance workflows that observe and evaluate AI agents at scale, including an LLM-as-judge proof of concept that evaluates **10+ agentic workflows**. Outside work I fine-tune open models and send fixes upstream to the tools I use.

## Impact

<picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/impact-mobile-dark.svg"><source media="(max-width: 600px)" srcset="assets/impact-mobile-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/impact-desktop-dark.svg"><img alt="Measured impact from past roles. Third-party model spend down 80%. Agent hallucinations down 60%. Time to complete an application down 60%. Manual candidate screening down 90%. API security incidents down 60%. Database response time down 35%." src="assets/impact-desktop-light.svg" width="100%"></picture>

At scale: **50,000+** concurrent users, dashboards over **25+** APIs, **90%+** test coverage, **35+** engineers trained.

## Selected work

Two systems I built end to end, and two fixes merged into open source projects. Each card opens the code.

<!-- work:start -->
<p>
<a href="https://github.com/Jayanth-reflex/amd-hackathon-2026"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/work/amd-hackathon-2026-dark.svg"><img alt="A 35B open model, fine-tuned on one GPU. LLM fine-tune. Challenge: Take Qwen3.6-35B-A3B from data to release, solo, on a single AMD MI300X. Build: LoRA, merge and abliteration in PyTorch on ROCm. Llama Guard 3 handles safety at the app layer. Result: Shipped as a 9-quant GGUF ladder. 3.1k downloads across my Hugging Face models. 48h solo, one MI300X." src="assets/work/amd-hackathon-2026-light.svg" width="400"></picture></a>
<a href="https://github.com/Jayanth-reflex/lastbite-swiggy-mcp"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/work/lastbite-swiggy-mcp-dark.svg"><img alt="Order food in plain English, confirm before it pays. Agent and MCP. Challenge: An agent that spends real money must not act on a misread request. Build: LangGraph builds the cart over Swiggy's MCP server. TypeScript, Next.js and Redis around it. Result: Live demo. Three confirmations and a 30-second grace timer come before any order. 3 human confirmation gates." src="assets/work/lastbite-swiggy-mcp-light.svg" width="400"></picture></a>
<a href="https://github.com/deepset-ai/haystack/pull/12988"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/work/haystack-12988-dark.svg"><img alt="Links that survive document parsing. Open source, merged. Challenge: Hyperlink addresses inside Word table cells were lost in Haystack's DOCX converter. Build: Fixed DOCXToDocument so table cells keep every link address. Result: Merged upstream on Sep 28, 2026. 27.4k stars on deepset-ai/haystack." src="assets/work/haystack-12988-light.svg" width="400"></picture></a>
<a href="https://github.com/NandhaKishorM/laya/pull/624"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/work/laya-624-dark.svg"><img alt="No small packets left waiting. Open source, merged. Challenge: Without TCP_NODELAY, TCP can hold back small writes to batch them. Build: Set TCP_NODELAY on every connection laya's server accepts. Result: Merged upstream on Sep 27, 2026. 36.6k stars on NandhaKishorM/laya." src="assets/work/laya-624-light.svg" width="400"></picture></a>
</p>
<!-- work:end -->

[Try the food-ordering agent live](https://swiggy-mcp.vercel.app) or [download the fine-tuned models](https://huggingface.co/Reflex-jr).

**More upstream fixes**

<!-- upstream:start -->
- **BerriAI/litellm** (66.5k stars, in review): [fix(alerting): send one budget alert when concurrent checks hit the same budget event](https://github.com/BerriAI/litellm/pull/45581)
- **miurahr/py7zr** (563 stars, in review): [Fix infinite loop when compressed data ends early](https://github.com/miurahr/py7zr/pull/754)
<!-- upstream:end -->

<details>
<summary><b>More projects</b></summary>
<br>

- **[domain-flipper-agent](https://github.com/Jayanth-reflex/domain-flipper-agent)**: LangGraph agents read trends, generate and value domain names, check trademarks and availability, then wait for a human to approve. Python, Claude API, FastMCP, Postgres.
- **[file-password-remover](https://github.com/Jayanth-reflex/file-password-remover)**: strips passwords from PDF, Office, ZIP and 7-Zip files you own, entirely offline, and re-opens every output to verify it. Building it surfaced the py7zr hang above.
- **[global-health-radar](https://github.com/Jayanth-reflex/global-health-radar)**: a worldwide disease tracker. Spring Boot services behind a JWT gateway, with a transactional outbox, PostGIS and two levels of caching, all on free hosting.
- **[reflex-whoop](https://github.com/Jayanth-reflex/reflex-whoop)**: an iOS app that syncs the WHOOP API and reads live heart rate from the band over read-only Bluetooth. Swift, SwiftUI, Core Bluetooth, GRDB.

</details>

## Experience

**Senior Software Engineer**, AI governance and agent evaluation<br>
Jul 2026 – present

- Designing governance workflows for the observability and evaluation of AI agents at scale
- Trained 20+ developers on AWS and Azure AI services

**Senior Developer**, production generative AI platform<br>
Sep 2025 – Jun 2026

- Built a RAG platform on AWS Bedrock with semantic and vector search and Responsible AI guardrails, serving millions of users and cutting application completion time by 60%
- Cut hallucinations by 60% across LangGraph agent workflows through prompt templates and systematic prompt and model evaluation
- Fine-tuned, evaluated and deployed a domain small language model with PyTorch, Hugging Face Transformers and Weights & Biases on Docker and Kubernetes, cutting third-party model costs by 80%
- Unified modern identity management and legacy JWT users under one role-based access model, enforced CSP and HSTS, and moved hardcoded secrets into AWS Systems Manager
- Mentored 3 developers and trained 15+ engineers on RAG and agentic workflows

<details>
<summary><b>Software Engineer</b>, enterprise backend and integrations, Feb 2022 – Mar 2025</summary>
<br>

Includes a trainee period.

- Built a RAG chatbot that grounds answers in enterprise content, and an integration layer across 10+ systems using REST, SOAP and Apache Kafka pipelines
- Designed 4 Spring Boot microservices serving 50,000+ concurrent users on Docker and Kubernetes
- Secured APIs with Azure API Management, OAuth2 and JWT, cutting security incidents by 60%
- Built React and TypeScript dashboards over 25+ APIs
- Tuned MySQL schemas with JPA and Hibernate for 35% faster responses, with JUnit5 suites at 90%+ coverage

</details>

**Recognition**: won a Vista-backed hackathon with an agentic hiring system that shortlists, interviews and recommends candidates across 1M+ applicant records, cutting manual screening by 90%. Rising Star award for AI integration delivery. Google Generative AI, AWS and Microsoft Azure certified. B.Tech, JNTUH (MRCET), 2022.

## Stack

- **Agents and retrieval**: LangGraph, MCP, tool calling, human-in-the-loop, LLM-as-judge, RAG, embeddings, vector and semantic search, prompt engineering
- **Models**: PyTorch, Transformers, PEFT / LoRA, quantization, vLLM, Weights & Biases
- **Backend**: Python, FastAPI, Java, Spring Boot, Kafka, REST, SOAP, microservices
- **Data**: PostgreSQL, MySQL, MongoDB, Supabase, Redis, ETL pipelines
- **Safety and security**: guardrails, Llama Guard, Responsible AI, RBAC, OAuth2 / JWT, CSP, HSTS
- **Platform**: AWS Bedrock, Azure, Docker, Kubernetes, GitHub Actions, Jenkins, Splunk, New Relic
- **Interface**: React, Next.js, TypeScript, dashboards, data viz

## Activity

<picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/activity-mobile-dark.svg"><source media="(max-width: 600px)" srcset="assets/activity-mobile-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/activity-desktop-dark.svg"><img alt="GitHub contribution calendar for the last 12 months, excluding automated commits, with commit, pull request, issue and upstream repository totals." src="assets/activity-desktop-light.svg" width="100%"></picture>

Automated data-refresh commits are excluded.

## Let's talk

Hiring for a senior or staff role in LLM engineering, AI platforms or backend infrastructure? I'm in Hyderabad, open to remote work or relocation, and I reply to every message within 24 hours.

**[jayanth.sde.fsd@gmail.com](mailto:jayanth.sde.fsd@gmail.com)** or **[message me on LinkedIn](https://linkedin.com/in/jayanth-sde)**

<sub>Find my open source work useful? <a href="https://github.com/sponsors/Jayanth-reflex">Sponsor it</a>.</sub>
