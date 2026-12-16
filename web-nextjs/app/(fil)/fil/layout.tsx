import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("fil");

export default function FilRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="fil">{children}</RootLayout>;
}
