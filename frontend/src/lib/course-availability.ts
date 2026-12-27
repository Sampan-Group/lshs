export interface CourseAvailabilityConfig {
  level: number;
  slug: string;
  /** Whether the course is officially launched and open for enrolment. */
  isAvailableForEnrolment: boolean;
  /** Whether the course is shown in public navigation and course listings. */
  isPubliclyListed: boolean;
  /** Whether search engines may index the course page and include it in sitemap.xml. */
  isIndexable: boolean;
  /** Display label when the course is not yet open for enrolment. */
  statusLabel: string;
}

/**
 * Centralised course availability configuration.
 *
 * LSHS currently offers only the CIPS Level 4 Diploma.
 * To launch Level 5 or Level 6 (or other levels) in the future,
 * flip `isAvailableForEnrolment`, `isPubliclyListed`, and `isIndexable` to `true` here.
 */
export const COURSE_AVAILABILITY: Record<string, CourseAvailabilityConfig> = {
  "level-2-certificate": {
    level: 2,
    slug: "level-2-certificate",
    isAvailableForEnrolment: false,
    isPubliclyListed: false,
    isIndexable: false,
    statusLabel: "Currently Unavailable",
  },
  "level-3-certificate": {
    level: 3,
    slug: "level-3-certificate",
    isAvailableForEnrolment: false,
    isPubliclyListed: false,
    isIndexable: false,
    statusLabel: "Currently Unavailable",
  },
  "level-4-certificate": {
    level: 4,
    slug: "level-4-certificate",
    isAvailableForEnrolment: true,
    isPubliclyListed: true,
    isIndexable: true,
    statusLabel: "Enrolling Now",
  },
  "level-5-certificate": {
    level: 5,
    slug: "level-5-certificate",
    isAvailableForEnrolment: false,
    isPubliclyListed: false,
    isIndexable: false,
    statusLabel: "Coming Soon",
  },
  "level-6-certificate": {
    level: 6,
    slug: "level-6-certificate",
    isAvailableForEnrolment: false,
    isPubliclyListed: false,
    isIndexable: false,
    statusLabel: "Coming Soon",
  },
};

function resolveSlugFromInput(slugOrLevelOrHref: string | number): string | null {
  if (typeof slugOrLevelOrHref === "number") {
    const match = Object.values(COURSE_AVAILABILITY).find(
      (c) => c.level === slugOrLevelOrHref,
    );
    return match ? match.slug : null;
  }

  const trimmed = slugOrLevelOrHref.trim();
  if (COURSE_AVAILABILITY[trimmed]) {
    return trimmed;
  }

  // Handle hrefs like "/courses/level-4-certificate" or "/apprenticeships/level-4"
  const slugSegment = trimmed.split("/").filter(Boolean).pop() ?? "";
  if (COURSE_AVAILABILITY[slugSegment]) {
    return slugSegment;
  }

  const levelMatch = slugSegment.match(/^level-(\d+)$/);
  if (levelMatch) {
    const levelNum = Number(levelMatch[1]);
    const match = Object.values(COURSE_AVAILABILITY).find(
      (c) => c.level === levelNum,
    );
    return match ? match.slug : null;
  }

  return null;
}

export function getCourseAvailability(
  slugOrLevelOrHref: string | number,
): CourseAvailabilityConfig | undefined {
  const slug = resolveSlugFromInput(slugOrLevelOrHref);
  return slug ? COURSE_AVAILABILITY[slug] : undefined;
}

export function isCourseAvailable(slugOrLevelOrHref: string | number): boolean {
  return getCourseAvailability(slugOrLevelOrHref)?.isAvailableForEnrolment ?? false;
}

export function isCoursePubliclyListed(
  slugOrLevelOrHref: string | number,
): boolean {
  return getCourseAvailability(slugOrLevelOrHref)?.isPubliclyListed ?? false;
}

export function isCourseIndexable(slugOrLevelOrHref: string | number): boolean {
  return getCourseAvailability(slugOrLevelOrHref)?.isIndexable ?? false;
}
