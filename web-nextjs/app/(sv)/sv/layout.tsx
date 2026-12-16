import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("sv");

export default function SvRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="sv">{children}</RootLayout>;
}
