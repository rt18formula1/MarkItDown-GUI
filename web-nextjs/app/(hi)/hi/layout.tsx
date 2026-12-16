import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("hi");

export default function HiRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="hi">{children}</RootLayout>;
}
