import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import JsonLd from "../components/JsonLd";
import { createPageMetadata } from "@/lib/site-config";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us — CIPS Study & Exam Centre Admissions",
  description:
    "Contact London School of Higher Studies (LSHS) for CIPS Level 4 Diploma admissions, online CIPS study guidance, and CIPS exam centre enquiries.",
  path: "/contact",
  keywords: [
    "Contact LSHS",
    "London School of Higher Studies",
    "CIPS study centre",
    "CIPS exam centre",
    "CIPS Level 4 admissions",
  ],
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Contact Us", path: "/contact" },
]);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <ContactClient />
    </>
  );
}
