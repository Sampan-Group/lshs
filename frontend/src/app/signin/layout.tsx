import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/site-config";

export const metadata: Metadata = createPageMetadata({
  title: "Staff Sign In",
  description: "Sign in to the London School of Higher Studies staff portal.",
  path: "/signin",
  noIndex: true,
});

export default function SignInLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
