import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import LayoutProvider from "./provider/LayoutProvider";
import DashboardQueryProvider from "./dashboard/query-provider";
import { AuthProvider } from "./contexts/AuthContext";
import { NotificationProvider } from "@/contexts/NotificationContext";
import { NotificationToast } from "../app/components/NotificationToast";
import JsonLd from "./components/JsonLd";
import { SITE_INFO, SITE_URL } from "@/lib/site-config";
import {
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/structured-data";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0c79bf",
};

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "London School of Higher Studies (LSHS) | CIPS Level 4 Diploma & Study Centre",
    template: "%s | London School of Higher Studies",
  },
  description:
    "London School of Higher Studies (LSHS) is a CIPS Approved Study Centre offering online CIPS study and exam centre support for the CIPS Level 4 Diploma in Procurement and Supply.",
  keywords: [
    "LSHS",
    "London School of Higher Studies",
    "CIPS Level 4 Diploma in Procurement and Supply",
    "online CIPS study",
    "CIPS study centre",
    "CIPS exam centre",
    "CIPS Approved Study Centre",
    "CIPS Level 4",
  ],
  authors: [{ name: SITE_INFO.name, url: SITE_URL }],
  creator: SITE_INFO.name,
  publisher: SITE_INFO.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/logo/lshslogos.png", sizes: "any", type: "image/png" }],
    shortcut: "/logo/lshslogos.png",
    apple: [
      { url: "/logo/lshslogos.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: SITE_INFO.name,
    title:
      "London School of Higher Studies (LSHS) | CIPS Level 4 Diploma & Study Centre",
    description:
      "CIPS Approved Study Centre offering online CIPS study and exam centre support for the CIPS Level 4 Diploma in Procurement and Supply.",
    images: [
      {
        url: SITE_INFO.defaultOgImage,
        alt: SITE_INFO.defaultOgImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "London School of Higher Studies (LSHS) | CIPS Level 4 Diploma & Study Centre",
    description:
      "CIPS Approved Study Centre offering online CIPS study and exam centre support for the CIPS Level 4 Diploma in Procurement and Supply.",
    images: [SITE_INFO.defaultOgImage],
  },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <head>
        <JsonLd data={[buildOrganizationJsonLd(), buildWebSiteJsonLd()]} />
      </head>
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <DashboardQueryProvider>
            <NotificationProvider>
              <LayoutProvider>{children}</LayoutProvider>
              <NotificationToast />
            </NotificationProvider>
          </DashboardQueryProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
