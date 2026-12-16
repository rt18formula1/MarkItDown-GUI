import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("sk");

export default function SkRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="sk">{children}</RootLayout>;
}
