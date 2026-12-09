# Editing the website

The website is a static page. Most content lives in small source files; `build-site.js` writes it into `index.html` and generates the files AI agents and search engines read. Do not edit the generated parts of `index.html` by hand (they sit between `START: generated` / `END` comments).

| What | Edit this file |
| --- | --- |
| Research section | `research.md` |
| Publications and preprints | `publications.json` |
| News, profile facts, profile links, research topics | `profile.json` |
| Teaching, educational material, contact layout | `index.html` directly |

## research.md

Use one `# Research` heading, three `##` headings for the research pillars, and `###` headings for individual projects. Paragraphs may contain plain text, *emphasis*, **bold**, and links in standard Markdown form. Separate paragraphs with blank lines. The text before the first pillar is the research introduction.

## publications.json

One entry per publication. Required: `year`, `type` (`preprint`, `article`, `conference` or `thesis`), `title`, `authors` (APA style, e.g. `Stark, P., Hall, O., & Grillitsch, M.`), `venue`, `url`. Optional: `date` (YYYY-MM-DD), `doi`, `firstAuthor`, `highlight` (gold badge), `summary` (one sentence, shown on the page and to AI agents), `links` (extra links such as code).

## profile.json

`news` is the Latest News list, newest first; each item has `date`, `title`, `text`, optional `links` and `image`. When you get an ORCID iD, add `"orcid": "https://orcid.org/0000-..."` at the top level; it is then added to the identity data and to llms.txt automatically. Adding `"email"` makes the address machine-readable (and visible to spam bots).

## Build

After saving changes, open a terminal in this folder and run:

```
node build-site.js
```

This regenerates the research section, news, publication list and structured data (JSON-LD) in `index.html`, and rewrites `llms.txt` (a plain Markdown profile for AI agents) and `sitemap.xml`. Use `node build-site.js --watch` to rebuild on every save. Refresh the browser to see changes. Changes are local until the site is published (commit and push).

## Why the site is built this way

AI agents and most crawlers read the HTML without running JavaScript, so everything important (publications, news) is written into the page as plain HTML. The JSON-LD block tells search engines and agents who you are and links your profiles (Scholar, LU portal, GitHub, LinkedIn, ORCID), which separates you from other people named Stark. `llms.txt` gives agents the whole profile in one short Markdown file.
