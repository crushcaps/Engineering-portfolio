import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  capabilities,
  education,
  experience,
  filters,
  projects,
  site,
} from "./content.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function layout({ title, description, path, body }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/fonts/IBMPlexSans-Regular.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/IBMPlexSerif-Medium.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/src/styles.css">
  <script type="module" src="/src/site.js"></script>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-row">
      <a class="brand" href="/">${esc(site.name)}</a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <nav id="site-nav" class="site-nav" aria-label="Primary">
        <a href="/#projects">Projects</a>
        <a href="/#experience">Experience</a>
        <a href="${esc(site.resume)}">Resume</a>
        <a href="mailto:${esc(site.email)}">Contact</a>
      </nav>
    </div>
  </header>
  ${body}
  <footer class="site-footer">
    <div class="wrap footer-row">
      <p>${esc(site.name)} · ${esc(site.role)}</p>
      <p>
        <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>
        · <a href="${esc(site.phoneHref)}">${esc(site.phone)}</a>
        · <a href="${esc(site.linkedin)}">LinkedIn</a>
      </p>
    </div>
  </footer>
  <div class="lightbox" hidden>
    <div class="lightbox-bar">
      <p class="lightbox-caption"></p>
      <button type="button" class="lightbox-close">Close</button>
    </div>
    <button type="button" class="lightbox-nav prev" aria-label="Previous image">‹</button>
    <img class="lightbox-image" alt="">
    <button type="button" class="lightbox-nav next" aria-label="Next image">›</button>
  </div>
</body>
</html>
`;
}

function homePage() {
  const cards = projects
    .map(
      (project) => `
      <article class="card" data-category="${esc(project.category)}">
        <a class="card-link" href="/work/${esc(project.slug)}/index.html">
          <div class="card-media">
            <img src="${esc(project.cover)}" alt="${esc(project.coverAlt)}" width="800" height="600" loading="lazy">
          </div>
          <div class="card-body">
            <p class="eyebrow"><span>${esc(project.number)}</span> ${esc(project.categoryLabel)}</p>
            <h3>${esc(project.shortTitle)}</h3>
            <p class="card-title">${esc(project.title)}</p>
            <p>${esc(project.dek)}</p>
            <p class="card-meta">${esc(project.org)} · ${esc(project.meta)}</p>
          </div>
        </a>
      </article>`
    )
    .join("\n");

  const filterButtons = filters
    .map(
      (filter, index) =>
        `<button type="button" class="filter${index === 0 ? " is-active" : ""}" data-filter="${esc(filter.id)}" aria-pressed="${index === 0 ? "true" : "false"}">${esc(filter.label)}</button>`
    )
    .join("");

  const jobs = experience
    .map(
      (job) => `
      <article class="job">
        <div class="job-head">
          <h3>${esc(job.title)}</h3>
          <p class="job-dates">${esc(job.dates)}</p>
        </div>
        <p class="job-org">${esc(job.org)}</p>
        <ul>
          ${job.bullets.map((bullet) => `<li>${esc(bullet)}</li>`).join("")}
        </ul>
      </article>`
    )
    .join("");

  const caps = capabilities
    .map(
      (item) => `
      <article class="cap">
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.body)}</p>
      </article>`
    )
    .join("");

  const body = `
  <main id="main">
    <section class="hero">
      <div class="wrap hero-grid">
        <div>
          <p class="kicker">Portfolio</p>
          <h1>${esc(site.name)}</h1>
          <p class="role">${esc(site.role)}</p>
          <p class="location">${esc(site.location)}</p>
          <p class="intro">${esc(site.intro)}</p>
          <div class="hero-actions">
            <a class="button" href="#projects">View projects</a>
            <a class="button button-ghost" href="${esc(site.resume)}">Download resume</a>
          </div>
        </div>
        <aside class="contact-card" aria-label="Contact">
          <p class="kicker">Contact</p>
          <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>
          <a href="${esc(site.phoneHref)}">${esc(site.phone)}</a>
          <a href="${esc(site.linkedin)}">linkedin.com/in/cory-tillman-78937b101</a>
          <p class="contact-note">U.S. citizen · Denver, CO</p>
        </aside>
      </div>
    </section>

    <section class="section" id="projects">
      <div class="wrap">
        <div class="section-head">
          <div>
            <p class="kicker">Selected work</p>
            <h2>Nine projects</h2>
          </div>
          <p class="section-note">Academic builds, independent Onshape designs, and professional hardware. Open a project for the full write-up, gallery, and PDF.</p>
        </div>
        <div class="filters" role="toolbar" aria-label="Filter projects">
          ${filterButtons}
        </div>
        <div class="grid" id="project-grid">
          ${cards}
        </div>
        <p class="empty-filter" hidden>No projects in this filter.</p>
      </div>
    </section>

    <section class="section section-alt" id="experience">
      <div class="wrap">
        <div class="section-head">
          <div>
            <p class="kicker">Background</p>
            <h2>Experience and capabilities</h2>
          </div>
          <p class="section-note">Drawn from the 2026 resume. Dates, employers, and skills are unchanged.</p>
        </div>
        <div class="jobs">${jobs}</div>
        <div class="caps">${caps}</div>
        <article class="education">
          <p class="kicker">Education</p>
          <h3>${esc(education.degree)}</h3>
          <p>${esc(education.school)} · ${esc(education.dates)}</p>
          <p>${esc(education.notes)}</p>
        </article>
      </div>
    </section>
  </main>`;

  return layout({
    title: `${site.name} — ${site.role}`,
    description: site.intro,
    path: "/",
    body,
  });
}

function projectPage(project, index) {
  const prev = projects[index - 1];
  const next = projects[index + 1];
  const sections = project.sections
    .map(
      (section) => `
      <section class="prose-block">
        <h2>${esc(section.heading)}</h2>
        ${section.paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
      </section>`
    )
    .join("");

  const gallery = project.gallery
    .map(
      (image, imageIndex) => `
      <figure class="shot">
        <button type="button" class="shot-button" data-gallery-index="${imageIndex}" aria-label="Open image: ${esc(image.caption)}">
          <img src="${esc(image.src)}" alt="${esc(image.alt)}" loading="lazy">
        </button>
        <figcaption>${esc(image.caption)}</figcaption>
      </figure>`
    )
    .join("");

  const tags = project.skills.map((skill) => `<li>${esc(skill)}</li>`).join("");

  const body = `
  <main id="main" class="case">
    <div class="wrap">
      <p class="crumb"><a href="/#projects">Projects</a> <span>/</span> ${esc(project.number)}</p>
      <header class="case-hero">
        <p class="eyebrow"><span>${esc(project.number)}</span> ${esc(project.categoryLabel)}</p>
        <h1>${esc(project.title)}</h1>
        <p class="dek">${esc(project.dek)}</p>
        <p class="case-meta">${esc(project.org)} · ${esc(project.meta)}</p>
        <div class="hero-actions">
          <a class="button" href="${esc(project.pdf)}">Download PDF</a>
          <a class="button button-ghost" href="/#projects">All projects</a>
        </div>
      </header>

      <figure class="case-lead">
        <button type="button" class="shot-button" data-gallery-index="0" aria-label="Open lead image">
          <img src="${esc(project.gallery[0].src)}" alt="${esc(project.gallery[0].alt)}">
        </button>
        <figcaption>${esc(project.gallery[0].caption)}</figcaption>
      </figure>

      <div class="case-layout">
        <div class="case-copy">
          ${sections}
        </div>
        <aside class="case-aside">
          <p class="kicker">Skills and tools</p>
          <ul class="tags">${tags}</ul>
          <a class="button button-block" href="${esc(project.pdf)}">${esc(project.pdfLabel)}</a>
        </aside>
      </div>

      <section class="gallery-block">
        <div class="section-head">
          <div>
            <p class="kicker">Gallery</p>
            <h2>Renders, drawings, and photos</h2>
          </div>
          <p class="section-note">Select an image to open it larger.</p>
        </div>
        <div class="gallery" data-gallery>
          ${gallery}
        </div>
      </section>

      <nav class="pager" aria-label="Project navigation">
        ${prev ? `<a href="/work/${esc(prev.slug)}/index.html"><span>Previous</span>${esc(prev.shortTitle)}</a>` : `<span></span>`}
        ${next ? `<a class="next" href="/work/${esc(next.slug)}/index.html"><span>Next</span>${esc(next.shortTitle)}</a>` : `<span></span>`}
      </nav>
    </div>
  </main>`;

  return layout({
    title: `${project.title} — ${site.name}`,
    description: project.dek,
    path: `/work/${project.slug}/index.html`,
    body,
  });
}

writeFileSync(join(root, "index.html"), homePage());
projects.forEach((project, index) => {
  const dir = join(root, "work", project.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), projectPage(project, index));
});

console.log(`Wrote home page and ${projects.length} case studies.`);
