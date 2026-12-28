import type { Metadata } from "next";
import HtmlClone from "@/components/HtmlClone";
import JsonLd from "@/components/JsonLd";
import {
  CASE_STUDIES,
  CASE_STUDIES_DESCRIPTION,
  CASE_STUDIES_KEYWORDS,
  CASE_STUDIES_OG_DESCRIPTION,
  CASE_STUDIES_TITLE,
} from "@/lib/case-studies";
import { caseStudiesSchemas } from "@/lib/page-metadata";
import { CASE_STUDY_SCRIPTS } from "@/lib/scripts";
import { shareMetadata } from "@/lib/seo";
import markup from "./markup.html";

// The server never sees a fragment, so old shared links are forwarded in the browser.
const forwardOldLinks = `var r=${JSON.stringify(
  Object.fromEntries(CASE_STUDIES.map((study) => [`#${study.legacyHash}`, study.route])),
)}[location.hash];if(r)location.replace(r);`;

export const metadata: Metadata = shareMetadata({
  title: CASE_STUDIES_TITLE,
  description: CASE_STUDIES_DESCRIPTION,
  path: "/case-studies",
  keywords: CASE_STUDIES_KEYWORDS,
  ogDescription: CASE_STUDIES_OG_DESCRIPTION,
  image: "/images/case-studies/pb973-website-after-redesign.webp",
  imageAlt: "PB(973) transformed website after AllOfTech rebuild",
});

export default function CaseStudiesPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: forwardOldLinks }} />
      <JsonLd data={caseStudiesSchemas()} />
      <HtmlClone html={markup} scripts={CASE_STUDY_SCRIPTS} />
    </>
  );
}
