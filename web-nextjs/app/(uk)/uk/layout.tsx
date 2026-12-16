import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("uk");

export default function UkRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="uk">{children}</RootLayout>;
}
