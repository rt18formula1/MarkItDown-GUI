import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("ml");

export default function MlRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="ml">{children}</RootLayout>;
}
