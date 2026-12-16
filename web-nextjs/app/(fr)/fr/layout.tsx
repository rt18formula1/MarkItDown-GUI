import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("fr");

export default function FrRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="fr">{children}</RootLayout>;
}
