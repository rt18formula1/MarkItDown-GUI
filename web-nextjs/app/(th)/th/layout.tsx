import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("th");

export default function ThRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="th">{children}</RootLayout>;
}
