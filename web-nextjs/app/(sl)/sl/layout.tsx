import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("sl");

export default function SlRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="sl">{children}</RootLayout>;
}
