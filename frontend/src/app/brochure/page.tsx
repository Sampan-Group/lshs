import type { Metadata } from "next";
import Link from "next/link";
import BrochureRequestCard from "../components/BrochureModal/BrochureRequestCard";
import JsonLd from "../components/JsonLd";
import { createPageMetadata } from "@/lib/site-config";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Download CIPS Level 4 Course Brochure",
  description:
    "Download the London School of Higher Studies (LSHS) CIPS Level 4 Diploma in Procurement and Supply course brochure, syllabus, and fee details.",
  path: "/brochure",
  keywords: [
    "LSHS brochure",
    "CIPS Level 4 brochure",
    "CIPS Level 4 Diploma in Procurement and Supply",
    "London School of Higher Studies",
    "online CIPS study",
  ],
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Course Brochure", path: "/brochure" },
]);

export default function BrochurePage() {
  return (
    <main className="min-h-screen bg-slate-50 pt-28 pb-16 px-4 sm:px-6 md:pt-36 md:pb-24">
      <JsonLd data={breadcrumbJsonLd} />

      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-8 md:mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B73B9] mb-2">
            London School of Higher Studies
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#001B30] tracking-tight">
            CIPS Course Brochure
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            Complete the short form below to unlock and download the official
            LSHS CIPS Level 4 Diploma brochure.
          </p>
        </div>

        <BrochureRequestCard modalType="brochure" variant="page" />

        <div className="mt-8 text-center text-sm text-slate-500">
          Want to explore the programme first?{" "}
          <Link
            href="/courses/level-4-certificate"
            className="font-semibold text-[#0B73B9] hover:underline"
          >
            View CIPS Level 4 Diploma
          </Link>
        </div>
      </div>
    </main>
  );
}
