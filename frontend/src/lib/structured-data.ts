import { SITE_INFO, SITE_URL, buildAbsoluteUrl } from "./site-config";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_INFO.name,
    alternateName: SITE_INFO.shortName,
    url: SITE_URL,
    logo: buildAbsoluteUrl(SITE_INFO.defaultOgImage),
    description:
      "London School of Higher Studies (LSHS) is a CIPS Approved Study Centre offering online CIPS study and exam centre support for the CIPS Level 4 Diploma in Procurement and Supply.",
    email: SITE_INFO.email,
    telephone: SITE_INFO.phones[0],
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: SITE_INFO.addresses.registered.streetAddress,
        addressLocality: SITE_INFO.addresses.registered.addressLocality,
        postalCode: SITE_INFO.addresses.registered.postalCode,
        addressCountry: SITE_INFO.addresses.registered.addressCountry,
      },
      {
        "@type": "PostalAddress",
        streetAddress: SITE_INFO.addresses.ukOffice.streetAddress,
        addressLocality: SITE_INFO.addresses.ukOffice.addressLocality,
        postalCode: SITE_INFO.addresses.ukOffice.postalCode,
        addressCountry: SITE_INFO.addresses.ukOffice.addressCountry,
      },
      {
        "@type": "PostalAddress",
        streetAddress: SITE_INFO.addresses.bdOffice.streetAddress,
        addressLocality: SITE_INFO.addresses.bdOffice.addressLocality,
        addressCountry: SITE_INFO.addresses.bdOffice.addressCountry,
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+44-7515-106586",
        contactType: "admissions",
        email: SITE_INFO.email,
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+44-20-3376-6160",
        contactType: "customer support",
        email: SITE_INFO.email,
        availableLanguage: ["English"],
      },
    ],
    sameAs: [...SITE_INFO.socialLinks],
    parentOrganization: {
      "@type": "Organization",
      name: SITE_INFO.parentOrganization,
      url: SITE_INFO.parentOrganizationUrl,
    },
    identifier: [
      {
        "@type": "PropertyValue",
        name: "CIPS Approved Centre Number",
        value: SITE_INFO.cipsCentreNumber,
      },
      {
        "@type": "PropertyValue",
        name: "License Number",
        value: SITE_INFO.licenseNumber,
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "CIPS Qualifications at LSHS",
      itemListElement: [
        {
          "@type": "Course",
          name: "CIPS Level 4 Diploma in Procurement and Supply",
          courseCode: "CIPS-L4",
          url: buildAbsoluteUrl("/courses/level-4-certificate"),
          provider: {
            "@type": "EducationalOrganization",
            "@id": `${SITE_URL}/#organization`,
          },
        },
      ],
    },
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_INFO.name,
    alternateName: SITE_INFO.shortName,
    publisher: {
      "@type": "EducationalOrganization",
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.path),
    })),
  };
}

export interface CourseJsonLdOptions {
  name: string;
  description: string;
  path: string;
  courseCode?: string;
  educationalLevel?: string;
  numberOfCredits?: number;
  studyModes?: string[];
}

export function buildCourseJsonLd({
  name,
  description,
  path,
  courseCode,
  educationalLevel,
  numberOfCredits,
  studyModes,
}: CourseJsonLdOptions) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description,
    url: buildAbsoluteUrl(path),
    ...(courseCode ? { courseCode } : {}),
    ...(educationalLevel ? { educationalLevel } : {}),
    ...(numberOfCredits ? { numberOfCredits } : {}),
    provider: {
      "@type": "EducationalOrganization",
      name: SITE_INFO.name,
      url: SITE_URL,
    },
    ...(studyModes && studyModes.length > 0
      ? {
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: studyModes,
            instructor: {
              "@type": "Organization",
              name: SITE_INFO.name,
            },
          },
        }
      : {}),
  };
}
