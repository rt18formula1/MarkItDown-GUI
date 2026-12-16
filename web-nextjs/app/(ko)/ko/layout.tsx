import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("ko");

export default function KoRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="ko">{children}</RootLayout>;
}
