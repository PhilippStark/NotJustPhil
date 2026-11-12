const fs = require('fs');
const path = require('path');
const root = __dirname;
const source = path.join(root, 'research.md');
const destination = path.join(root, 'index.html');
const start = '<!-- RESEARCH CONTENT START: generated from research.md -->';
const end = '<!-- RESEARCH CONTENT END -->';

function escape(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function inline(text) {
  return escape(text)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}
function build() {
  const markdown = fs.readFileSync(source, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const lines = markdown.split('\n');
  let title = false, pillars = 0, inPillar = false, intro = [], body = [], paragraph = [];
  function flush() {
    if (!paragraph.length) return;
    const text = inline(paragraph.join(' ').trim());
    (inPillar ? body : intro).push(`<p${inPillar ? '' : ' class="body-text" style="margin-bottom:1.5rem;"'}>${text}</p>`);
    paragraph = [];
  }
  for (const line of lines) {
    if (!line.trim()) { flush(); continue; }
    let match;
    if ((match = line.match(/^# (.+)$/))) {
      flush(); if (title || pillars || match[1].trim() !== 'Research') throw Error('Begin with exactly one # Research heading.');
      title = true;
    } else if ((match = line.match(/^## (.+)$/))) {
      flush(); if (!title) throw Error('Add # Research before the pillars.');
      if (inPillar) body.push('</div></div>');
      inPillar = true; pillars++;
      body.push(`<div class="research-track"><div class="track-bar bar-${pillars}"></div><div class="track-content"><h3>${inline(match[1])}</h3>`);
    } else if ((match = line.match(/^### (.+)$/))) {
      flush(); if (!inPillar) throw Error('Projects must follow a pillar heading.');
      body.push(`<h4>${inline(match[1])}</h4>`);
    } else if (/^#/.test(line)) throw Error('Only #, ## and ### headings are supported.');
    else paragraph.push(line.trim());
  }
  flush();
  if (!title || pillars !== 3) throw Error('research.md needs # Research and exactly three ## pillar headings.');
  body.push('</div></div>');
  const html = fs.readFileSync(destination, 'utf8');
  if (html.split(start).length !== 2 || html.split(end).length !== 2 || html.indexOf(end) < html.indexOf(start)) throw Error('Research markers are missing or duplicated in index.html.');
  const generated = `\n      ${intro.join('\n      ')}\n      <div class="research-tracks">\n        ${body.join('\n        ')}\n      </div>\n      `;
  const updated = html.slice(0, html.indexOf(start) + start.length) + generated + html.slice(html.indexOf(end));
  if (updated !== html) fs.writeFileSync(destination, updated, 'utf8');
  console.log('Research section updated from research.md.');
}
try { build(); } catch (error) { console.error(error.message); process.exitCode = 1; }
if (process.argv.includes('--watch')) {
  console.log('Watching research.md. Press Ctrl+C to stop.');
  fs.watchFile(source, { interval: 500 }, () => { try { build(); } catch (error) { console.error(error.message); } });
}
