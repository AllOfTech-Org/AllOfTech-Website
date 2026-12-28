import { PUBLISHED_FAQS } from "@/lib/published-faq";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Accordion markup for site-core.js. The first answer starts open. */
export function faqItemsHtml() {
  return PUBLISHED_FAQS.map(({ question, answer, link }, index) => {
    const open = index === 0;
    const id = `faq-${index + 1}`;
    const linkHtml = link
      ? `<p><a class="faq-answer__link" href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a></p>`
      : "";
    return `<article class="faq-item${open ? " is-open" : ""}">
  <h3 class="faq-item__heading"><button class="faq-question" type="button" id="${id}-question" aria-expanded="${open}" aria-controls="${id}-answer"><span class="faq-question-text">${escapeHtml(question)}</span><span class="faq-chevron" aria-hidden="true">+</span></button></h3>
  <div class="faq-answer" id="${id}-answer"${open ? "" : " hidden"}><p>${escapeHtml(answer)}</p>${linkHtml}</div>
</article>`;
  }).join("\n");
}
