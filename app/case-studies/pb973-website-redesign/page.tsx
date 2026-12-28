import type { Metadata } from "next";
import CaseStudyPage from "@/components/CaseStudyPage";
import { getCaseStudy } from "@/lib/case-studies";
import { caseStudyMetadata } from "@/lib/page-metadata";

const study = getCaseStudy("pb973-website-redesign");

export const metadata: Metadata = caseStudyMetadata(study);

export default function Pb973CaseStudyPage() {
  return <CaseStudyPage study={study} />;
}
