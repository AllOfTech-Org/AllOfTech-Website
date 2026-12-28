import type { Metadata } from "next";
import CaseStudyPage from "@/components/CaseStudyPage";
import { getCaseStudy } from "@/lib/case-studies";
import { caseStudyMetadata } from "@/lib/page-metadata";

const study = getCaseStudy("mashover-ai-customer-support");

export const metadata: Metadata = caseStudyMetadata(study);

export default function MashoverCaseStudyPage() {
  return <CaseStudyPage study={study} />;
}
