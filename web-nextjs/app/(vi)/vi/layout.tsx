import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("vi");

export default function ViRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="vi">{children}</RootLayout>;
}
