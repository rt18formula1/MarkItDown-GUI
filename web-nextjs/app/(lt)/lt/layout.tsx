import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("lt");

export default function LtRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="lt">{children}</RootLayout>;
}
