import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("lv");

export default function LvRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="lv">{children}</RootLayout>;
}
