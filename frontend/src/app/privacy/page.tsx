import type { Metadata } from "next";
import PrivacyClient from "./PrivacyClient";
import JsonLd from "../components/JsonLd";
import { createPageMetadata } from "@/lib/site-config";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Read the London School of Higher Studies (LSHS) Privacy Policy detailing how we collect, use, and protect personal information.",
  path: "/privacy",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Privacy Policy", path: "/privacy" },
]);

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <PrivacyClient />
    </>
  );
}
