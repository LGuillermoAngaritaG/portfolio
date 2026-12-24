// @ts-nocheck
// The page to send: a job description beside its proof, as one HTML file that needs nothing else.

const SHEET_CSS = `
@page { margin: 16mm 15mm; }
* { box-sizing: border-box; }
body { margin: 0 auto; max-width: 54rem; padding: 2.5rem 1.25rem 4rem; background: #fff; color: #16262f; font: 400 1rem/1.5 system-ui, sans-serif; font-variant-numeric: tabular-nums; }
h1, h2, p, ul { margin: 0; padding: 0; }
ul { list-style: none; }
a { color: #16262f; text-underline-offset: .18em; overflow-wrap: anywhere; }
button { min-height: 48px; padding: .5rem 1.25rem; border: 0; background: #16262f; color: #fff; font: inherit; font-weight: 650; cursor: pointer; }
:focus-visible { outline: 3px solid #16262f; outline-offset: 2px; }
.bar { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem 1.5rem; margin-bottom: 2.5rem; }
.bar a { display: inline-flex; align-items: center; min-height: 48px; }
h1 { font-size: 2rem; font-weight: 750; letter-spacing: -.025em; line-height: 1.15; }
.who { margin-top: .25rem; font-size: 1.125rem; }
.quiet { color: #43564d; }
.when { white-space: nowrap; }
.count { margin-top: 1.75rem; font-size: 1.375rem; font-weight: 650; line-height: 1.3; letter-spacing: -.01em; text-wrap: balance; }
.lost { margin-top: .5rem; max-width: 44rem; }
.rows { margin-top: 1.75rem; }
.end { break-inside: avoid; }
.end .rows { margin-top: 0; border-bottom: 1px solid #b9c6be; }
.rows > li { display: grid; grid-template-columns: 2fr 3fr; gap: .5rem 2rem; padding: 1rem 0; border-top: 1px solid #b9c6be; break-inside: avoid; }
.rows > li > * { min-width: 0; overflow-wrap: anywhere; }
h2 { font-size: 1rem; font-weight: 700; line-height: 1.4; }
.proof + .proof, .no + .proof { margin-top: .75rem; }
.proof b { font-weight: 650; }
.no { display: flex; gap: .5rem; align-items: baseline; font-weight: 650; }
.no::before { content: ''; flex: none; width: 11px; height: 11px; border: 2px dashed currentColor; border-radius: 2px; }
footer { margin-top: 1.5rem; font-size: .875rem; }
footer a { display: inline-block; }
@media (max-width: 40rem) { .rows > li { grid-template-columns: minmax(0, 1fr); } }
@media print { .bar { display: none; } body { max-width: none; padding: 0; font-size: 10.5pt; } }
`;

const safe = text => String(text).replace(/[&<>"]/g, sign => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[sign]);
const link = (text, url) => (/^(https?|mailto):/.test(url) ? `<a href="${safe(url)}">${safe(text)}</a>` : safe(text));

// The last row stays with the contacts, so no printed page has only the last two lines.
/** Every text is data here. The caller has already chosen the language and the proofs. */
export function sheet({ lang, t, name, title, url, contacts, job, count, missing, rows, date }) {
	const row = ({ requirement, gaps, proofs }) => `<li><h2>${safe(requirement)}</h2><div>${gaps.map(gap => `<p class="no">${safe(gap)}</p>`).join('')}${proofs.map(proof => `<p class="proof"><b>${link(proof.title, proof.url)}</b>${proof.when ? ` <span class="quiet when">${safe(proof.when)}</span>` : ''}${proof.text ? `<br>${safe(proof.text)}` : ''}</p>`).join('')}</div></li>`;
	const heading = job ? `${name} · ${job}` : name;
	return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${safe(heading)}</title>
<style>${SHEET_CSS}</style>
</head>
<body>
<div class="bar"><button type="button" onclick="print()">${safe(t.sheetPrint)}</button><span class="quiet">${safe(t.sheetHint)}</span></div>
<h1>${safe(name)}</h1>
<p class="who">${safe(title)}</p>
${job ? `<p class="who quiet">${safe(t.sheetFor(job))}</p>\n` : ''}<p class="count">${safe(count)}</p>
${missing.length ? `<p class="lost"><b>${safe(t.noProofFor)}:</b> ${safe(missing.join(' · '))}</p>\n` : ''}<ul class="rows">
${rows.slice(0, -1).map(row).join('\n')}
</ul>
<div class="end"><ul class="rows">${rows.slice(-1).map(row).join('')}</ul>
<footer class="quiet"><p>${contacts.map(([, address]) => link(address.replace(/^(mailto:|https?:\/\/(www\.)?)/, '').replace(/\/$/, ''), address)).join(' · ')}</p><p>${safe(t.sheetSource(date))}${/^https?:/.test(url) ? ` ${link(url.replace(/^https?:\/\//, ''), url)}` : ''}</p></footer></div>
</body>
</html>
`;
}
