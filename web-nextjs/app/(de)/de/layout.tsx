import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("de");

export default function DeRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="de">{children}</RootLayout>;
}
