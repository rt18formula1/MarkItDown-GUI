import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("en");

export default function EnRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="en">{children}</RootLayout>;
}
