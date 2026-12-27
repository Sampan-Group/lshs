import type { Metadata } from "next";
import CourseDetailClient from "./CourseDetailClient";
import JsonLd from "@/app/components/JsonLd";
import cipsCoursesData from "@/app/data/cipsCourse.json";
import { createPageMetadata } from "@/lib/site-config";
import { isCourseIndexable } from "@/lib/course-availability";
import { buildBreadcrumbJsonLd, buildCourseJsonLd } from "@/lib/structured-data";

type CourseEntry = (typeof cipsCoursesData)[number];

function findCourse(slug: string): CourseEntry | undefined {
  return cipsCoursesData.find((c) => c.slug === slug);
}

export async function generateStaticParams() {
  return cipsCoursesData.map((course) => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = findCourse(slug);

  if (!course) {
    return createPageMetadata({
      title: "Course Not Found",
      description:
        "The requested CIPS qualification page could not be found at London School of Higher Studies.",
      path: `/courses/${slug}`,
      noIndex: true,
    });
  }

  const indexable = isCourseIndexable(course.slug);
  const isLevel4 = course.level === 4;
  const description = isLevel4
    ? "Study the CIPS Level 4 Diploma in Procurement and Supply online with London School of Higher Studies (LSHS), a CIPS Approved Study Centre and exam centre."
    : course.hero.sub_headline;

  return createPageMetadata({
    title: course.hero.headline,
    description,
    path: `/courses/${course.slug}`,
    noIndex: !indexable,
    keywords: [
      course.hero.headline,
      "LSHS",
      "London School of Higher Studies",
      "online CIPS study",
      "CIPS study centre",
      "CIPS exam centre",
      ...(isLevel4
        ? ["CIPS Level 4 Diploma in Procurement and Supply"]
        : []),
    ],
  });
}

export default async function CourseDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = findCourse(slug);

  if (!course) {
    return <CourseDetailClient />;
  }

  const indexable = isCourseIndexable(course.slug);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Courses", path: "/courses" },
    { name: course.hero.headline, path: `/courses/${course.slug}` },
  ]);

  const structuredData = indexable
    ? [
        breadcrumbJsonLd,
        buildCourseJsonLd({
          name: course.hero.headline,
          description: course.hero.sub_headline,
          path: `/courses/${course.slug}`,
          courseCode: `CIPS-L${course.level}`,
          educationalLevel: `Level ${course.level}`,
          studyModes: ["Online", "Distance Learning", "Tutor-Led"],
        }),
      ]
    : breadcrumbJsonLd;

  return (
    <>
      <JsonLd data={structuredData} />
      <CourseDetailClient />
    </>
  );
}
