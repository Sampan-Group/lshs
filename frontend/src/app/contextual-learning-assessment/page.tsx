import type { Metadata } from "next";
import AssessmentClient from "./AssessmentClient";
import JsonLd from "../components/JsonLd";
import { createPageMetadata } from "@/lib/site-config";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Contextual Learning Assessment — CIPS Readiness Check",
  description:
    "Complete the LSHS Contextual Learning Assessment to evaluate your readiness for the CIPS Level 4 Diploma in Procurement and Supply.",
  path: "/contextual-learning-assessment",
  keywords: [
    "CIPS readiness assessment",
    "CIPS Level 4 Diploma",
    "LSHS assessment",
    "online CIPS study",
  ],
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  {
    name: "Contextual Learning Assessment",
    path: "/contextual-learning-assessment",
  },
]);

export default function ContextualLearningAssessmentPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <AssessmentClient />
    </>
  );
}
