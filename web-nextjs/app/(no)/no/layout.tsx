import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("no");

export default function NoRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="no">{children}</RootLayout>;
}
