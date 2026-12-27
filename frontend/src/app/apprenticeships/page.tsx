import type { Metadata } from "next";
import ApprenticeshipsClient from "./ApprenticeshipsClient";
import JsonLd from "../components/JsonLd";
import { createPageMetadata } from "@/lib/site-config";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Procurement & Supply Chain Apprenticeships",
  description:
    "Explore CIPS-aligned procurement and supply chain apprenticeship pathways with London School of Higher Studies (LSHS), a CIPS Approved Study Centre.",
  path: "/apprenticeships",
  keywords: [
    "CIPS apprenticeships",
    "procurement apprenticeship",
    "CIPS Level 4",
    "London School of Higher Studies",
    "CIPS study centre",
  ],
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Apprenticeships", path: "/apprenticeships" },
]);

export default function ApprenticeshipsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <ApprenticeshipsClient />
    </>
  );
}
