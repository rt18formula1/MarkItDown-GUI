import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("nl");

export default function NlRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="nl">{children}</RootLayout>;
}
