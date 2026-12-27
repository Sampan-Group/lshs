import type { Metadata } from "next";
import TermsClient from "./TermsClient";
import JsonLd from "../components/JsonLd";
import { createPageMetadata } from "@/lib/site-config";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Terms & Conditions",
  description:
    "Read the London School of Higher Studies (LSHS) Terms and Conditions governing website use, CIPS study enrolment, and services.",
  path: "/terms",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Terms & Conditions", path: "/terms" },
]);

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <TermsClient />
    </>
  );
}
