import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("te");

export default function TeRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="te">{children}</RootLayout>;
}
