import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("ta");

export default function TaRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="ta">{children}</RootLayout>;
}
