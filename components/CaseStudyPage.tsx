import HtmlClone from "@/components/HtmlClone";
import JsonLd from "@/components/JsonLd";
import type { CaseStudy } from "@/lib/case-studies";
import { caseStudyHtml } from "@/lib/case-study-html";
import { caseStudySchemas } from "@/lib/page-metadata";
import { CASE_STUDY_SCRIPTS } from "@/lib/scripts";

export default function CaseStudyPage({ study }: { study: CaseStudy }) {
  return (
    <>
      <JsonLd data={caseStudySchemas(study)} />
      <HtmlClone html={caseStudyHtml(study)} scripts={CASE_STUDY_SCRIPTS} />
    </>
  );
}
