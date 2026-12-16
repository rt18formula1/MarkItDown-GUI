import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("zh");

export default function ZhRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="zh">{children}</RootLayout>;
}
