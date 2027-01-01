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

Each bar is what's left of the old number. At scale: **50,000+** concurrent users, dashboards over **25+** APIs, **90%+** test coverage, **35+** engineers trained.

## Selected work

Two systems I built end to end, and two fixes merged into open source projects. Click any panel for the code.

<!-- work:start -->
<p><a href="https://github.com/Jayanth-reflex/amd-hackathon-2026"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/work/amd-hackathon-2026-mobile-dark.svg"><source media="(max-width: 600px)" srcset="assets/work/amd-hackathon-2026-mobile-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/work/amd-hackathon-2026-desktop-dark.svg"><img alt="A 35B model, tuned solo in 48 hours. LLM fine-tune. Challenge: Take Qwen3.6-35B-A3B from raw data to release on a single AMD MI300X. Build: LoRA, merge and abliteration in PyTorch on ROCm, with Llama Guard 3 at the app layer. Result: 9 GGUF quants shipped. 3.1k downloads across my Hugging Face models." src="assets/work/amd-hackathon-2026-desktop-light.svg" width="100%"></picture></a></p>
<p><a href="https://github.com/Jayanth-reflex/lastbite-swiggy-mcp"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/work/lastbite-swiggy-mcp-mobile-dark.svg"><source media="(max-width: 600px)" srcset="assets/work/lastbite-swiggy-mcp-mobile-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/work/lastbite-swiggy-mcp-desktop-dark.svg"><img alt="An agent that asks before it spends. Agent and MCP. Challenge: Order food in plain English, without a misread request turning into a real order. Build: LangGraph builds the cart over Swiggy's MCP server, in TypeScript and Next.js with Redis. Result: Three human gates and a 30-second grace timer before every order." src="assets/work/lastbite-swiggy-mcp-desktop-light.svg" width="100%"></picture></a></p>
<p><a href="https://github.com/deepset-ai/haystack/pull/12988"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/work/haystack-12988-mobile-dark.svg"><source media="(max-width: 600px)" srcset="assets/work/haystack-12988-mobile-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/work/haystack-12988-desktop-dark.svg"><img alt="Links that survive document parsing. Open source, merged. Challenge: Haystack's Word converter dropped the address of any link inside a table cell. Build: I fixed DOCXToDocument so every cell keeps its links. Result: Merged Sep 28, 2026 into deepset-ai/haystack, 27.4k stars." src="assets/work/haystack-12988-desktop-light.svg" width="100%"></picture></a></p>
<p><a href="https://github.com/NandhaKishorM/laya/pull/624"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/work/laya-624-mobile-dark.svg"><source media="(max-width: 600px)" srcset="assets/work/laya-624-mobile-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/work/laya-624-desktop-dark.svg"><img alt="No small packet left waiting. Open source, merged. Challenge: By default, TCP can hold small writes back to batch them together. Build: I set TCP_NODELAY on every connection laya's server accepts. Result: Merged Sep 27, 2026 into NandhaKishorM/laya, 36.6k stars." src="assets/work/laya-624-desktop-light.svg" width="100%"></picture></a></p>
<!-- work:end -->

[Try the food-ordering agent live](https://swiggy-mcp.vercel.app) or [download the fine-tuned models](https://huggingface.co/Reflex-jr).

**Also upstream**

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

## The path

<picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/path-mobile-dark.svg"><source media="(max-width: 600px)" srcset="assets/path-mobile-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/path-desktop-dark.svg"><img alt="The career in three chapters. February 2022, Software Engineer: made services scale, with 4 Spring Boot microservices for 50,000+ concurrent users and 60% fewer API security incidents. September 2025, Senior Developer: put LLMs in production, with RAG on AWS Bedrock for millions of users and a fine-tuned model that cut third-party spend by 80%. July 2026 to now, Senior Software Engineer: governance and evaluation for AI agents at scale, with 20+ developers trained." src="assets/path-desktop-light.svg" width="100%"></picture>

## Stack

<picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/stack-mobile-dark.svg"><source media="(max-width: 600px)" srcset="assets/stack-mobile-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/stack-desktop-dark.svg"><img alt="Tech stack in the order a request meets it. Interface: React, Next.js, TypeScript, dashboards, data viz. Agents: LangGraph, LLM-as-judge, tool calling, MCP, human-in-the-loop. Retrieval: RAG, vector search, embeddings, semantic search, prompt engineering. Models: PyTorch, PEFT and LoRA, vLLM, Transformers, quantization, Weights and Biases. Safety: guardrails, Llama Guard, Responsible AI, RBAC, OAuth2 and JWT, CSP, HSTS. Services: Python, FastAPI, Java, Spring Boot, Kafka, REST, SOAP, microservices. Data: PostgreSQL, MongoDB, MySQL, Supabase, Redis, ETL pipelines. Platform: AWS Bedrock, Docker, Kubernetes, Azure, GitHub Actions, Jenkins, Splunk, New Relic." src="assets/stack-desktop-light.svg" width="100%"></picture>

## Activity

<picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/activity-mobile-dark.svg"><source media="(max-width: 600px)" srcset="assets/activity-mobile-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/activity-desktop-dark.svg"><img alt="GitHub contributions per week over the last 12 months, excluding automated commits, with commit, pull request, issue and upstream repository totals." src="assets/activity-desktop-light.svg" width="100%"></picture>

Automated data-refresh commits are excluded.

## Let's talk

<a href="mailto:jayanth.sde.fsd@gmail.com"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/contact-mobile-dark.svg"><source media="(max-width: 600px)" srcset="assets/contact-mobile-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/contact-desktop-dark.svg"><img alt="Building AI that has to hold up? Email me. I'm open to senior and staff roles, and I reply within 24 hours." src="assets/contact-desktop-light.svg" width="100%"></picture></a>

LLM engineering, AI platforms or backend infrastructure. Based in Hyderabad, open to remote work or relocation.

**[jayanth.sde.fsd@gmail.com](mailto:jayanth.sde.fsd@gmail.com)** or **[message me on LinkedIn](https://linkedin.com/in/jayanth-sde)**

<sub>Find my open source work useful? <a href="https://github.com/sponsors/Jayanth-reflex">Sponsor it</a>.</sub>
