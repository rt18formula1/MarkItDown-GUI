import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("el");

export default function ElRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="el">{children}</RootLayout>;
}
