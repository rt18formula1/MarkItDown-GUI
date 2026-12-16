import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("mr");

export default function MrRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="mr">{children}</RootLayout>;
}
