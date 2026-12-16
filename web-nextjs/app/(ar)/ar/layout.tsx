import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("ar");

export default function ArRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="ar">{children}</RootLayout>;
}
