# Editing the website

The website is a static page. Research content is maintained in `research.md`; edit this file rather than the generated research section of `index.html`.

Use one `# Research` heading, three `##` headings for the research pillars, and `###` headings for individual projects. Paragraphs may contain plain text, *emphasis*, **bold**, and links in standard Markdown form. Separate paragraphs with blank lines. The text before the first pillar is the research introduction.

After saving changes, open a terminal in this folder and run:

```
node build-research.js
```

This regenerates the research section in `index.html`. To update it automatically while editing, run `node build-research.js --watch` and leave that terminal open. Refresh the browser to see changes. Changes are local until the site is published.

Profile, news, publications and other sections are currently edited directly in `index.html`.
