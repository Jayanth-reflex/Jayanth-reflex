#!/usr/bin/env node
// Regenerates every card in assets/ and the generated sections of README.md.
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
import { cases } from './content.mjs';

const LOGIN = 'Jayanth-reflex';
const HF_AUTHOR = 'Reflex-jr';
const CACHE = join(ROOT, 'data/github.json');
const ASSETS = join(ROOT, 'assets');
const WORK_DIR = join(ASSETS, 'work');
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

// README: only the blocks between the work and upstream markers are generated.
const picture = (src, alt) =>
  `<picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="${src}-mobile-dark.svg"><source media="(max-width: 600px)" srcset="${src}-mobile-light.svg"><source media="(prefers-color-scheme: dark)" srcset="${src}-desktop-dark.svg"><img alt="${esc(alt)}" src="${src}-desktop-light.svg" width="100%"></picture>`;
const workBlock = `<!-- work:start -->
${resolved
  .map((c) => {
    const alt = `${c.concept}. ${c.kind}. Challenge: ${c.challenge} Build: ${c.build} Result: ${c.result}`;
    return `<p><a href="${c.url}">${picture(`assets/work/${c.slug}`, alt)}</a></p>`;
  })
  .join('\n')}
<!-- work:end -->`;

// The 4 most recent upstream PRs, minus the ones already shown as case studies.
const featured = new Set(cases.map((c) => c.pr));
const more = [...data.pullRequests]
  .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  .slice(0, 4)
  .filter((pr) => !featured.has(prId(pr)));
const upstreamBlock = `<!-- upstream:start -->
${more.map((pr) => `- **${pr.repo}** (${compact(pr.stars)} stars, ${pr.status === 'merged' ? 'merged' : 'in review'}): [${pr.title}](${pr.url})`).join('\n')}
<!-- upstream:end -->`;

const replaceBlock = (text, name, content) => {
  const re = new RegExp(`<!-- ${name}:start -->[\\s\\S]*<!-- ${name}:end -->`);
  if (!re.test(text)) throw new Error(`README.md is missing the <!-- ${name}:start --> / <!-- ${name}:end --> markers.`);
  return text.replace(re, content);
};
let readme = readFileSync(README, 'utf8');
readme = replaceBlock(readme, 'work', workBlock);
readme = replaceBlock(readme, 'upstream', upstreamBlock);
writeFileSync(README, readme);

console.log(`Built ${written.length} SVGs from ${offline ? 'cached' : 'live'} data.`);
