import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("ms");

export default function MsRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="ms">{children}</RootLayout>;
}
