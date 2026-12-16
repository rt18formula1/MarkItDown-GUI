import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("id");

export default function IdRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="id">{children}</RootLayout>;
}
