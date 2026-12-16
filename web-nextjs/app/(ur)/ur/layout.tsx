import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("ur");

export default function UrRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="ur">{children}</RootLayout>;
}
