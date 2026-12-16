import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("cs");

export default function CsRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="cs">{children}</RootLayout>;
}
