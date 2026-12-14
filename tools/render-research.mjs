// Renders the Research archive from research.js into index.html, between the RESEARCH:START and
// RESEARCH:END markers. The page itself has no build step: run this after editing research.js,
// then commit both files.
//   node tools/render-research.mjs
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('..', import.meta.url).pathname;
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(root + 'research.js', 'utf8'), ctx);
const R = ctx.window.RESEARCH;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ext = u => /^https:\/\/grishchenko\.org\//.test(u) ? '' : ' target="_blank" rel="noopener"';
const a = (u, label) => `<a href="${esc(u)}"${ext(u)}>${esc(label)}</a>`;

const topics = ['all', ...new Set(R.papers.flatMap(p => p.topic.split(' · ')))];
const count = t => t === 'all' ? R.papers.length : R.papers.filter(p => p.topic.split(' · ').includes(t)).length;
const linkLabel = p => p.kind === 'preprint' ? 'arXiv' : p.kind === 'thesis' ? 'HAL' : p.kind === 'conference' ? 'Proc.' : 'DOI';

const papers = R.papers.map(p => `
    <li data-topic="${esc(p.topic)}">
      <div class="paper-row">
        <div class="pid">${esc(p.id)}</div>
        <div>
          <div class="pt">${esc(p.title)}</div>
          <div class="pa">${esc(p.authors)}</div>
          <div class="pv">${esc(p.venue)}</div>
          <div class="pmeta"><span>${esc(p.year)}</span><span class="topic">${esc(p.topic)}</span><span>${a(p.url, linkLabel(p))}${p.pdf && p.pdf !== p.url ? ' · ' + a(p.pdf, 'PDF') : ''}</span></div>
          ${p.note || p.keywords ? `<details class="more"><summary>Note</summary><div class="body">${p.note ? esc(p.note) : ''}${p.keywords ? `<div class="kw">${esc(p.keywords.join(' · '))}</div>` : ''}</div></details>` : ''}
        </div>
        <div class="pcite"><b>${p.cited == null ? '—' : esc(p.cited)}</b>cited</div>
      </div>
    </li>`).join('');

const talks = R.talks.map(t => {
  const label = t.poster ? 'Poster' : (/\.pdf$/i.test(t.slides) ? 'Slides' : 'Talk page');
  return `
    <li><div class="trow"><div class="d">${esc(t.date)}</div><div><div class="t">${esc(t.title)}</div><div class="w">${esc(t.where)}</div></div><div class="m">${a(t.slides, label)}${t.video ? ' · ' + a(t.video, 'Video') : ''}</div></div></li>`;
}).join('');

const teaching = R.teaching.map(c => `
    <li><div class="trow"><div class="d">${esc(c.years)}</div><div><div class="t">${esc(c.course)}</div><div class="w">${esc(c.where)} · ${esc(c.what)}</div></div><div class="m">${c.url ? a(c.url, 'Course page') : '<span style="color:var(--ink-soft)">—</span>'}</div></div></li>`).join('');

const html = `
  <div class="tabs" role="tablist" aria-label="Archive">
    <button role="tab" id="t-papers" aria-controls="p-papers" aria-selected="true">Papers</button>
    <button role="tab" id="t-talks" aria-controls="p-talks" aria-selected="false" tabindex="-1">Talks</button>
    <button role="tab" id="t-teaching" aria-controls="p-teaching" aria-selected="false" tabindex="-1">Teaching</button>
  </div>
  <div class="tabpanel" role="tabpanel" id="p-papers" aria-labelledby="t-papers">
    <div class="topics" aria-label="Filter by topic">${topics.map(t => `<button type="button" data-topic="${esc(t)}" aria-pressed="${t === 'all'}">${esc(t)} <span style="opacity:.8">${count(t)}</span></button>`).join('')}<span class="sr-only" id="papers-count" aria-live="polite"></span></div>
    <ol class="plist">${papers}
    </ol>
  </div>
  <div class="tabpanel" role="tabpanel" id="p-talks" aria-labelledby="t-talks" hidden>
    <ol class="plist">${talks}
    </ol>
    <p class="note">Links go to the talk pages of the 2016–2021 site (abstracts, dates, venues).</p>
  </div>
  <div class="tabpanel" role="tabpanel" id="p-teaching" aria-labelledby="t-teaching" hidden>
    <ol class="plist">${teaching}
    </ol>
    <p class="teach-p">Three years as a teaching assistant at UGA: numerical optimisation, convex and distributed optimisation, and the pre-MSc refresher. Before that, calculus at HSE and five years grading the Tournament of Towns.</p>
  </div>
`;

const put = (doc, name, body) => {
  const re = new RegExp(`(<!-- ${name}:START[^>]*-->)[\\s\\S]*?(<!-- ${name}:END -->)`);
  if (!re.test(doc)) throw new Error('markers missing: ' + name);
  return doc.replace(re, (_, s, e) => s + body + e);
};
let doc = fs.readFileSync(root + 'index.html', 'utf8');
doc = put(doc, 'RESEARCH', html);
fs.writeFileSync(root + 'index.html', doc);
console.log('research: %d papers, %d talks, %d courses', R.papers.length, R.talks.length, R.teaching.length);
