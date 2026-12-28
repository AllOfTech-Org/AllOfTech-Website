import type { Metadata } from "next";
import CaseStudyPage from "@/components/CaseStudyPage";
import { getCaseStudy } from "@/lib/case-studies";
import { caseStudyMetadata } from "@/lib/page-metadata";

const study = getCaseStudy("3d-product-animation-reel");

export const metadata: Metadata = caseStudyMetadata(study);

export default function AnimationReelCaseStudyPage() {
  return <CaseStudyPage study={study} />;
}
