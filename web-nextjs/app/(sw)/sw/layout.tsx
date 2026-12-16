import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("sw");

export default function SwRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="sw">{children}</RootLayout>;
}
