import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("pa");

export default function PaRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="pa">{children}</RootLayout>;
}
