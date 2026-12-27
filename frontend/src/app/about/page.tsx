import type { Metadata } from "next";
import AboutClient from "./AboutClient";
import JsonLd from "../components/JsonLd";
import { createPageMetadata } from "@/lib/site-config";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "About LSHS — CIPS Approved Study Centre",
  description:
    "Learn about London School of Higher Studies (LSHS), a CIPS Approved Study Centre (Centre No. 100005967) supporting online CIPS study and CIPS exam centre preparation.",
  path: "/about",
  keywords: [
    "London School of Higher Studies",
    "About LSHS",
    "CIPS Approved Study Centre",
    "CIPS study centre",
    "CIPS exam centre",
    "Sampan Group",
  ],
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
]);

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <AboutClient />
    </>
  );
}
