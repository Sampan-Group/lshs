import type { Metadata } from "next";

const DEFAULT_SITE_URL = "https://cips.lshs.co.uk";

function normalizeSiteUrl(rawUrl?: string): string {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return DEFAULT_SITE_URL;
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  return withProtocol.replace(/\/+$/, "");
}

/**
 * Active public site URL.
 * Defaults to https://cips.lshs.co.uk until domain migration.
 * Set NEXT_PUBLIC_SITE_URL=https://lshs.co.uk in Vercel on migration day.
 */
export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

/**
 * Separate CRM subdomain (excluded from public SEO indexing).
 */
export const CRM_URL = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_CRM_URL || "https://crm.lshs.co.uk",
);

export const SITE_INFO = {
  name: "London School of Higher Studies",
  shortName: "LSHS",
  parentOrganization: "Sampan Group",
  parentOrganizationUrl: "https://www.sampangroup.com.bd/",
  cipsCentreNumber: "100005967",
  licenseNumber: "TRAD/DNCC/034723/2025",
  email: "info@lshs.co.uk",
  admissionsEmail: "admissions@lshs.co.uk",
  phones: [
    "+44 7515 106586",
    "+44 2033 766160",
    "+880 19 1223 4588",
    "+880 19 0689 6326",
  ],
  addresses: {
    registered: {
      label: "Registered Address",
      streetAddress: "135 Tiptree Crescent",
      addressLocality: "Ilford",
      postalCode: "IG5 0SX",
      addressCountry: "GB",
    },
    ukOffice: {
      label: "UK Office",
      streetAddress: "Unit 7 Stanton Gate, 49 Mawney Road",
      addressLocality: "Essex",
      postalCode: "RM7 7HL",
      addressCountry: "GB",
    },
    bdOffice: {
      label: "BD Office",
      streetAddress: "Prantik, House - 412, Road - 29, Mohakhali DOHS",
      addressLocality: "Dhaka",
      addressCountry: "BD",
    },
  },
  socialLinks: [
    "https://www.facebook.com/lshs.co.uk/",
    "https://uk.linkedin.com/company/londoncollege/",
    "https://www.instagram.com/lshs.co.uk/",
    "https://www.youtube.com/@LondonSchoolofHigherStudies",
  ],
  defaultOgImage: "/logo/logo.webp",
  defaultOgImageAlt:
    "London School of Higher Studies — CIPS Approved Study Centre",
} as const;

export function buildAbsoluteUrl(path = "/"): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return normalizedPath === "/" ? SITE_URL : `${SITE_URL}${normalizedPath}`;
}

export interface PageMetadataOptions {
  title: string | { absolute: string };
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  ogTitle?: string;
  ogDescription?: string;
  image?: string;
  imageAlt?: string;
}

/**
 * Generates consistent per-route Metadata with self-referencing canonical URL,
 * Open Graph, Twitter Card, and optional noindex directives.
 */
export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
  ogTitle,
  ogDescription,
  image = SITE_INFO.defaultOgImage,
  imageAlt = SITE_INFO.defaultOgImageAlt,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = buildAbsoluteUrl(path);
  const plainTitle = typeof title === "string" ? title : title.absolute;
  const resolvedOgTitle =
    ogTitle ??
    (typeof title === "string" ? `${plainTitle} | ${SITE_INFO.name}` : plainTitle);
  const resolvedOgDescription = ogDescription ?? description;
  const resolvedImage = image.startsWith("http")
    ? image
    : buildAbsoluteUrl(image);

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
            googleBot: {
              index: false,
              follow: false,
            },
          },
        }
      : {}),
    openGraph: {
      type: "website",
      locale: "en_GB",
      url: canonicalUrl,
      siteName: SITE_INFO.name,
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [
        {
          url: resolvedImage,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [resolvedImage],
    },
  };
}
