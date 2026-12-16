import type { Metadata } from "next";
import RootLayout from "../../_components/root-layout";
import { siteMetadata } from "../../_lib/site";

export const metadata: Metadata = siteMetadata("ru");

export default function RuRootLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="ru">{children}</RootLayout>;
}
