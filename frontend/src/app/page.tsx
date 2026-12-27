import type { Metadata } from "next";
import AboutSection from "./components/AboutSection/AboutSection";
import AccreditationSection from "./components/AccreditationSection/AccreditationSection";
import AmbassadorSection from "./components/AmbassadorSection/AmbassadorSection";
import BannerSection from "./components/BannerSection/BannerSection";
import CipsNavigation from "./components/CipsNavigation/CipsNavigation";
import CourseCurriculumSection from "./components/CourseCurriculumSection/CourseCurriculumSection";
import CipsCoursesHome from "./components/CoursesSection/CoursesSection";
import DemoClassSection from "./components/DemoClassSection/DemoClassSection";
import FaqSection from "./components/FaqSection/FaqSection";
import GlobalReachSection from "./components/GlobalReachSection/GlobalReachSection";
import JsonLd from "./components/JsonLd";
import WhyChooseCips from "./components/WhyChooseCips/WhyChooseCips";
import { createPageMetadata } from "@/lib/site-config";
import { buildCourseJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: {
    absolute:
      "London School of Higher Studies (LSHS) | CIPS Level 4 Diploma & Study Centre",
  },
  ogTitle:
    "London School of Higher Studies (LSHS) | CIPS Level 4 Diploma & Study Centre",
  description:
    "Study the CIPS Level 4 Diploma in Procurement and Supply online with London School of Higher Studies (LSHS), a CIPS Approved Study Centre and exam centre.",
  path: "/",
  keywords: [
    "LSHS",
    "London School of Higher Studies",
    "CIPS Level 4 Diploma in Procurement and Supply",
    "online CIPS study",
    "CIPS study centre",
    "CIPS exam centre",
    "CIPS Approved Study Centre",
  ],
});

const level4CourseJsonLd = buildCourseJsonLd({
  name: "CIPS Level 4 Diploma in Procurement and Supply",
  description:
    "Ofqual-regulated CIPS Level 4 Diploma in Procurement and Supply delivered through online CIPS study and CIPS Approved Study Centre tutor support at London School of Higher Studies (LSHS).",
  path: "/courses/level-4-certificate",
  courseCode: "CIPS-L4",
  educationalLevel: "Level 4 Diploma",
  numberOfCredits: 60,
  studyModes: ["Online", "Distance Learning", "Tutor-Led"],
});

export default function Home() {
  return (
    <main className="space-y-24 pb-12 md:pb-16 min-h-screen">
      <JsonLd data={level4CourseJsonLd} />
      <BannerSection />
      {/* <HeroSection/> */}
      <CipsNavigation />
      <WhyChooseCips />
      <div>
        <CipsCoursesHome />
        <AboutSection />
        <AccreditationSection />
      </div>
      {/* <CampusSection/> */}
      <DemoClassSection/>
      <GlobalReachSection />
      <CourseCurriculumSection/>
      <AmbassadorSection />
      <FaqSection />
      {/* <GallerySection/> */}
      {/* <CipsCoursesBanner />
      <ApprenticeshipsBanner/>
      <GlobalPresence /> */}
      {/* <CTASection/> */}
    </main>
  );
}
