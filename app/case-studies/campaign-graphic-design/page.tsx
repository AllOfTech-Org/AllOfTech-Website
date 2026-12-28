import type { Metadata } from "next";
import CaseStudyPage from "@/components/CaseStudyPage";
import { getCaseStudy } from "@/lib/case-studies";
import { caseStudyMetadata } from "@/lib/page-metadata";

const study = getCaseStudy("campaign-graphic-design");

export const metadata: Metadata = caseStudyMetadata(study);

export default function CampaignDesignCaseStudyPage() {
  return <CaseStudyPage study={study} />;
}
