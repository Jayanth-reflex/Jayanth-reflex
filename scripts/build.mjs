#!/usr/bin/env node
// Regenerates every image in assets/ and the whole of README.md. Edit the words in scripts/content.mjs.
//
//   node scripts/build.mjs            fetch fresh data from GitHub, then build
//   node scripts/build.mjs --offline  build from the cached data/github.json
//
// Needs GITHUB_TOKEN, or a `gh auth login` session, unless --offline is passed.

import { writeFileSync, readFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, esc, compact } from './lib/svg.mjs';
import { themes } from './lib/theme.mjs';
import { fetchProfile } from './lib/github.mjs';
import { fetchModelDownloads } from './lib/huggingface.mjs';
import { heroCard } from './cards/hero.mjs';
import { impactCard } from './cards/impact.mjs';
import { studyCard } from './cards/study.mjs';
import { pathCard } from './cards/path.mjs';
import { stackCard } from './cards/stack.mjs';
import { activityCard } from './cards/activity.mjs';
import { contactCard } from './cards/contact.mjs';
import { sponsorCard } from './cards/sponsor.mjs';
import { headingType, proseType, buttonType, rowType, summaryType } from './cards/type.mjs';
import { cases, headings, prose, buttons, moreProjects, email } from './content.mjs';

const LOGIN = 'Jayanth-reflex';
const HF_AUTHOR = 'Reflex-jr';
const CACHE = join(ROOT, 'data/github.json');
const ASSETS = join(ROOT, 'assets');
const WORK_DIR = join(ASSETS, 'work');
const TYPE_DIR = join(ASSETS, 'type');
const README = join(ROOT, 'README.md');

const offline = process.argv.includes('--offline');
let data;
if (offline) {
  data = JSON.parse(readFileSync(CACHE, 'utf8'));
} else {
  const cached = JSON.parse(readFileSync(CACHE, 'utf8'));
  data = await fetchProfile(LOGIN);
  // A Hugging Face outage should not block the GitHub cards, so fall back to the last known count.
  data.modelDownloads = await fetchModelDownloads(HF_AUTHOR).catch((err) => {
    console.warn(`${err.message}; keeping the cached download count.`);
    return cached.modelDownloads;
  });
  writeFileSync(CACHE, JSON.stringify(data, null, 2) + '\n');
}

const written = [];
function write(path, svg) {
  writeFileSync(path, svg);
  written.push(path.replace(ROOT, ''));
}

mkdirSync(WORK_DIR, { recursive: true });
mkdirSync(TYPE_DIR, { recursive: true });

for (const t of Object.values(themes)) {
  for (const size of ['desktop', 'mobile']) {
    write(join(ASSETS, `hero-${size}-${t.name}.svg`), heroCard(t, size));
    write(join(ASSETS, `impact-${size}-${t.name}.svg`), impactCard(t, size));
    write(join(ASSETS, `activity-${size}-${t.name}.svg`), activityCard(t, data, size));
    write(join(ASSETS, `path-${size}-${t.name}.svg`), pathCard(t, size));
    write(join(ASSETS, `stack-${size}-${t.name}.svg`), stackCard(t, size));
    write(join(ASSETS, `contact-${size}-${t.name}.svg`), contactCard(t, size));
  }
  write(join(ASSETS, `sponsor-${t.name}.svg`), sponsorCard(t, data));
}

// Case study panels, each linking to its repo or pull request.
const prId = (pr) => `${pr.repo}#${pr.number}`;
const resolved = cases.map((c) => {
  const live = { downloads: compact(data.modelDownloads) };
  let url = c.url;
  if (c.pr) {
    const pr = data.pullRequests.find((p) => prId(p) === c.pr);
    if (pr?.status !== 'merged') throw new Error(`Featured pull request ${c.pr} is not in the fetched data as merged.`);
    url = pr.url;
    live.stars = compact(pr.stars);
    live.merged = new Date(pr.mergedAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  }
  return { ...c, url, result: c.result(live) };
});

const keep = new Set();
resolved.forEach((c, i) => {
  for (const t of Object.values(themes)) {
    for (const size of ['desktop', 'mobile']) {
      const file = `${c.slug}-${size}-${t.name}.svg`;
      keep.add(file);
      write(join(WORK_DIR, file), studyCard(t, c, i, size));
    }
  }
});
for (const file of readdirSync(WORK_DIR)) if (!keep.has(file)) rmSync(join(WORK_DIR, file));

const picture = (src, alt, width = ' width="100%"') =>
  `<picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="${src}-mobile-dark.svg"><source media="(max-width: 600px)" srcset="${src}-mobile-light.svg"><source media="(prefers-color-scheme: dark)" srcset="${src}-desktop-dark.svg"><img alt="${esc(alt)}" src="${src}-desktop-light.svg"${width}></picture>`;
const card = (name, alt) => picture(`assets/${name}`, alt);

// Type between the cards. Each helper writes its images and returns the HTML that shows them.
const typeKeep = new Set();
function type(name, draw) {
  for (const t of Object.values(themes)) {
    for (const size of ['desktop', 'mobile']) {
      const file = `${name}-${size}-${t.name}.svg`;
      typeKeep.add(file);
      write(join(TYPE_DIR, file), draw(t, size));
    }
  }
  return `assets/type/${name}`;
}
const heading = (id) => `<h3>${picture(type(`heading-${id}`, (t) => headingType(t, headings[id])), headings[id], '')}</h3>`;
const text = (id) => picture(type(`text-${id}`, (t, size) => proseType(t, prose[id], size)), prose[id].replaceAll('**', ''));
const button = (id) => `<a href="${buttons[id].url}">${picture(type(`button-${id}`, (t, size) => buttonType(t, buttons[id], size)), buttons[id].text, '')}</a>`;
const row = (id, r) => `<a href="${r.url}">${picture(type(`row-${id}`, (t, size) => rowType(t, r, size)), `${r.name}, ${r.meta}. ${r.text}`)}</a>`;

const work = resolved.map((c) => {
  const alt = `${c.concept}. ${c.kind}. Challenge: ${c.challenge} Build: ${c.build} Result: ${c.result}`;
  return `<p><a href="${c.url}">${picture(`assets/work/${c.slug}`, alt)}</a></p>`;
});

// The 4 most recent upstream PRs, minus the ones already shown as case studies.
const featured = new Set(cases.map((c) => c.pr));
const upstream = [...data.pullRequests]
  .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  .slice(0, 4)
  .filter((pr) => !featured.has(prId(pr)))
  .map((pr) => {
    // "fix(alerting): send one" reads better here as "Send one".
    const title = pr.title.replace(/^\w+(\([^)]*\))?!?:\s*/, '');
    const meta = `${compact(pr.stars)} stars, ${pr.status === 'merged' ? 'merged' : 'in review'}`;
    return row(prId(pr).replace(/\W+/g, '-').toLowerCase(), { name: pr.repo, meta, text: title[0].toUpperCase() + title.slice(1), url: pr.url });
  });
const more = moreProjects.map((p) => row(p.name, { ...p, url: `https://github.com/${LOGIN}/${p.name}` }));

const readme = `<!-- Generated by scripts/build.mjs. Edit scripts/content.mjs instead. -->
<a href="${buttons.portfolio.url}">${card('hero', 'Jayanth Reddy, senior GenAI and backend engineer. I ship LLM systems that hold up in production. RAG for millions of users, 80% lower model spend, 60% fewer hallucinations. Open to senior and staff roles. Hyderabad, remote or relocation.')}</a>

<p>${['email', 'resume', 'linkedin', 'portfolio', 'huggingface'].map(button).join('')}</p>

${heading('now')}

${text('now')}

${heading('impact')}

${card('impact', 'Measured impact from past roles. Third-party model spend down 80%. Agent hallucinations down 60%. Time to complete an application down 60%. Manual candidate screening down 90%. API security incidents down 60%. Database response time down 35%.')}

${text('impact')}

${heading('work')}

${text('work')}

${work.join('\n')}

<p>${['demo', 'models'].map(button).join('')}</p>

${upstream.length ? `${text('upstream')}\n\n${upstream.join('\n')}\n` : ''}
<details>
<summary>${picture(type('text-more', (t) => summaryType(t, 'More projects')), 'More projects', ' align="absmiddle"')}</summary>
<br>

${more.join('\n')}

</details>

${heading('path')}

${card('path', 'The career in three chapters. February 2022, Software Engineer: made services scale, with 4 Spring Boot microservices for 50,000+ concurrent users and 60% fewer API security incidents. September 2025, Senior Developer: put LLMs in production, with RAG on AWS Bedrock for millions of users and a fine-tuned model that cut third-party spend by 80%. July 2026 to now, Senior Software Engineer: governance and evaluation for AI agents at scale, with 20+ developers trained.')}

${heading('stack')}

${card('stack', 'Tech stack in the order a request meets it. Interface: React, Next.js, TypeScript, dashboards, data viz. Agents: LangGraph, LLM-as-judge, tool calling, MCP, human-in-the-loop. Retrieval: RAG, vector search, embeddings, semantic search, prompt engineering. Models: PyTorch, PEFT and LoRA, vLLM, Transformers, quantization, Weights and Biases. Safety: guardrails, Llama Guard, Responsible AI, RBAC, OAuth2 and JWT, CSP, HSTS. Services: Python, FastAPI, Java, Spring Boot, Kafka, REST, SOAP, microservices. Data: PostgreSQL, MongoDB, MySQL, Supabase, Redis, ETL pipelines. Platform: AWS Bedrock, Docker, Kubernetes, Azure, GitHub Actions, Jenkins, Splunk, New Relic.')}

${heading('activity')}

${card('activity', 'GitHub contributions per week over the last 12 months, excluding automated commits, with commit, pull request, issue and upstream repository totals.')}

${text('activity')}

${heading('talk')}

<a href="${buttons.email.url}">${card('contact', 'Building AI that has to hold up? Email me. I\'m open to senior and staff roles, and I reply within 24 hours.')}</a>

${text('talk')}

<p>${['email', 'linkedin', 'resume'].map(button).join('')}</p>

\`${email}\`

<p>${button('sponsor')}</p>
`;
writeFileSync(README, readme);
for (const file of readdirSync(TYPE_DIR)) if (!typeKeep.has(file)) rmSync(join(TYPE_DIR, file));

console.log(`Built ${written.length} SVGs from ${offline ? 'cached' : 'live'} data.`);
