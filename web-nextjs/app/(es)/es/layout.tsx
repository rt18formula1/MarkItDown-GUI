import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("es");

export default function EsRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="es">{children}</RootLayout>;
}
