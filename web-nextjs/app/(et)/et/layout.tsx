import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("et");

export default function EtRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="et">{children}</RootLayout>;
}
