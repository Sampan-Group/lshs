import type { Metadata } from "next";
import RefundClient from "./RefundClient";
import JsonLd from "../components/JsonLd";
import { createPageMetadata } from "@/lib/site-config";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Return & Refund Policy",
  description:
    "Review the London School of Higher Studies (LSHS) Return and Refund Policy for CIPS study programmes and exam registrations.",
  path: "/refund",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Return & Refund Policy", path: "/refund" },
]);

export default function RefundPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <RefundClient />
    </>
  );
}
