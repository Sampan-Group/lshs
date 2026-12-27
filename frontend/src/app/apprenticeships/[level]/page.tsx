import type { Metadata } from "next";
import ApprenticeshipLevelClient from "./ApprenticeshipLevelClient";
import JsonLd from "@/app/components/JsonLd";
import { apprenticeshipLevels } from "@/app/data/apprenticeshipData";
import { createPageMetadata } from "@/lib/site-config";
import { isCourseIndexable } from "@/lib/course-availability";
import { buildBreadcrumbJsonLd, buildCourseJsonLd } from "@/lib/structured-data";

function findApprenticeship(levelParam: string) {
  const num = Number(levelParam.replace("level-", ""));
  return apprenticeshipLevels.find((c) => c.level === num);
}

export async function generateStaticParams() {
  return apprenticeshipLevels.map((course) => ({
    level: `level-${course.level}`,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ level: string }>;
}): Promise<Metadata> {
  const { level } = await params;
  const course = findApprenticeship(level);

  if (!course) {
    return createPageMetadata({
      title: "Apprenticeship Not Found",
      description:
        "The requested apprenticeship pathway could not be found at London School of Higher Studies.",
      path: `/apprenticeships/${level}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: `Level ${course.level} ${course.subtitle} Apprenticeship`,
    description: course.description,
    path: `/apprenticeships/level-${course.level}`,
    noIndex: !isCourseIndexable(course.level),
    keywords: [
      `CIPS Level ${course.level}`,
      course.subtitle,
      "CIPS apprenticeship",
      "London School of Higher Studies",
      "LSHS",
    ],
  });
}

export default async function ApprenticeshipLevelPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level } = await params;
  const course = findApprenticeship(level);

  if (!course) {
    return <ApprenticeshipLevelClient />;
  }

  const path = `/apprenticeships/level-${course.level}`;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Apprenticeships", path: "/apprenticeships" },
    { name: `Level ${course.level} ${course.subtitle}`, path },
  ]);

  const courseJsonLd = buildCourseJsonLd({
    name: `Level ${course.level} ${course.subtitle}`,
    description: course.description,
    path,
    courseCode: `CIPS-APPR-L${course.level}`,
    educationalLevel: `Level ${course.level}`,
  });

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd, courseJsonLd]} />
      <ApprenticeshipLevelClient />
    </>
  );
}
