import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment Request",
  description: "Secure payment link for London School of Higher Studies.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function PayLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
