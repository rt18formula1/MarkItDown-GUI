import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("pl");

export default function PlRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="pl">{children}</RootLayout>;
}
