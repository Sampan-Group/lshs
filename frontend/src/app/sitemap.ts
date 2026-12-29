import type { MetadataRoute } from "next";
import cipsCoursesData from "./data/cipsCourse.json";
import { apprenticeshipLevels } from "./data/apprenticeshipData";
import { buildAbsoluteUrl } from "@/lib/site-config";
import { isCourseIndexable } from "@/lib/course-availability";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: buildAbsoluteUrl("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: buildAbsoluteUrl("/courses"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: buildAbsoluteUrl("/brochure"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: buildAbsoluteUrl("/about"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: buildAbsoluteUrl("/contact"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: buildAbsoluteUrl("/apprenticeships"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: buildAbsoluteUrl("/contextual-learning-assessment"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: buildAbsoluteUrl("/privacy"),
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: buildAbsoluteUrl("/terms"),
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: buildAbsoluteUrl("/refund"),
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const courseRoutes: MetadataRoute.Sitemap = cipsCoursesData
    .filter((course) => isCourseIndexable(course.slug))
    .map((course) => ({
      url: buildAbsoluteUrl(`/courses/${course.slug}`),
      lastModified: now,
      changeFrequency: "weekly",
      priority: course.level === 4 ? 0.95 : 0.8,
    }));

  const apprenticeshipRoutes: MetadataRoute.Sitemap = apprenticeshipLevels
    .filter((item) => isCourseIndexable(item.level))
    .map((item) => ({
      url: buildAbsoluteUrl(`/apprenticeships/level-${item.level}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: item.level === 4 ? 0.8 : 0.65,
    }));

  return [...staticRoutes, ...courseRoutes, ...apprenticeshipRoutes];
}
