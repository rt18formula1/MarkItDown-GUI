import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("hu");

export default function HuRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="hu">{children}</RootLayout>;
}
