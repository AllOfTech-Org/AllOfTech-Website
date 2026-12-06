import type { Metadata } from "next";
import HomeClone from "@/components/HomeClone";
import JsonLd from "@/components/JsonLd";
import { homeSectionMetadata } from "@/lib/home-sections";
import { teamSchemas } from "@/lib/page-metadata";

export const metadata: Metadata = homeSectionMetadata("/team");

export default function TeamPage() {
  return (
    <>
      <JsonLd data={teamSchemas()} />
      <HomeClone />
    </>
  );
}
