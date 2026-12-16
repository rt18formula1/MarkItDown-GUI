import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("da");

export default function DaRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="da">{children}</RootLayout>;
}
