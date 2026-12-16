import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("gu");

export default function GuRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="gu">{children}</RootLayout>;
}
