import { CASE_STUDIES, type CaseStudy } from "@/lib/case-studies";
import markup from "@/app/case-studies/markup.html";

/** Returns the `<section>` or `<div>` that carries `id`, including nested tags. */
function elementById(html: string, tag: "section" | "div", id: string) {
  const open = html.search(new RegExp(`<${tag}\\b[^>]*\\bid="${id}"`));
  if (open < 0) throw new Error(`Missing #${id} in case studies markup`);
  const boundary = new RegExp(`<${tag}\\b|</${tag}>`, "g");
  boundary.lastIndex = open;
  let depth = 0;
  for (let match = boundary.exec(html); match; match = boundary.exec(html)) {
    depth += match[0].startsWith("</") ? -1 : 1;
    if (depth === 0) return html.slice(open, boundary.lastIndex);
  }
  throw new Error(`Unclosed #${id} in case studies markup`);
}

/** The project block is shared with the index page, so it is edited in one place. */
export function caseStudyHtml(study: CaseStudy) {
  const project = elementById(markup, "section", study.slug).replace(
    /\s*<p class="csx-more">[\s\S]*?<\/p>/,
    "",
  );
  const details = study.details
    .map((item) => `<div><dt>${item.label}</dt><dd>${item.text}</dd></div>`)
    .join("");
  const review = study.review
    ? `<figure class="csx-quote"><blockquote><p>${study.review.quote}</p></blockquote><figcaption>${study.review.author}</figcaption></figure>`
    : "";
  const others = CASE_STUDIES.filter((entry) => entry.slug !== study.slug)
    .map(
      (entry) =>
        `<a class="csx-index__card csx--${entry.accent}" href="${entry.route}"><img src="${entry.cardImage}" alt="" width="320" height="200" loading="lazy" decoding="async"><span><strong>${entry.name}</strong><small>${entry.category}</small></span></a>`,
    )
    .join("");

  return `<main class="cs-page csx csx--detail csx--${study.accent}">
    <header class="csx-wrap csx-intro">
      <div class="csx-crumbs" role="navigation" aria-label="Breadcrumb">
        <a href="/">Home</a><span aria-hidden="true">/</span><a href="/case-studies">Case studies</a><span aria-hidden="true">/</span><span aria-current="page">${study.name}</span>
      </div>
      <h1>${study.heading}</h1>
      <p>${study.summary}</p>
    </header>
    ${project}
    <section class="csx-wrap csx-facts" aria-labelledby="project-details">
      <h2 id="project-details">Project details</h2>
      <dl>${details}</dl>
      ${review}
      <a class="csx-link" href="${study.service.href}">${study.service.label} <span aria-hidden="true">→</span></a>
    </section>
    <section class="csx-wrap csx-others" aria-labelledby="more-case-studies">
      <h2 id="more-case-studies">More case studies</h2>
      <div class="csx-index">${others}</div>
    </section>
    ${elementById(markup, "section", "start-your-project")}
  </main>
  ${study.slug === "campaign-graphic-design" ? elementById(markup, "div", "imageLightboxOverlay") : ""}`;
}
