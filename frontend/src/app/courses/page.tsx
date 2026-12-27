import type { Metadata } from "next";
import CoursesClient from "./CoursesClient";
import JsonLd from "../components/JsonLd";
import { createPageMetadata } from "@/lib/site-config";
import { buildBreadcrumbJsonLd, buildCourseJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "CIPS Courses — CIPS Level 4 Diploma in Procurement and Supply",
  description:
    "Explore CIPS qualifications at London School of Higher Studies (LSHS), featuring our flagship CIPS Level 4 Diploma in Procurement and Supply with online CIPS study and exam support.",
  path: "/courses",
  keywords: [
    "CIPS courses",
    "CIPS Level 4 Diploma in Procurement and Supply",
    "online CIPS study",
    "CIPS study centre",
    "CIPS exam centre",
    "LSHS",
  ],
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "CIPS Courses", path: "/courses" },
]);

const level4CourseJsonLd = buildCourseJsonLd({
  name: "CIPS Level 4 Diploma in Procurement and Supply",
  description:
    "Ofqual-regulated CIPS Level 4 Diploma in Procurement and Supply delivered through online CIPS study at London School of Higher Studies (LSHS).",
  path: "/courses/level-4-certificate",
  courseCode: "CIPS-L4",
  educationalLevel: "Level 4 Diploma",
  numberOfCredits: 60,
  studyModes: ["Online", "Distance Learning", "Tutor-Led"],
});

export default function CoursesPage() {
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd, level4CourseJsonLd]} />
      <CoursesClient />
    </>
  );
}
