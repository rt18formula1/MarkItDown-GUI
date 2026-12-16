import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("he");

export default function HeRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="he">{children}</RootLayout>;
}
