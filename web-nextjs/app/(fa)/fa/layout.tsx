import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("fa");

export default function FaRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="fa">{children}</RootLayout>;
}
