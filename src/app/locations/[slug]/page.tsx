import type { Metadata } from "next";
import { SeoEntryPage, seoEntryMetadata, seoParams } from "@/components/SeoEntryPage";

export const dynamicParams = false;
export function generateStaticParams() { return seoParams("locations"); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return seoEntryMetadata(slug, "locations", false);
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <SeoEntryPage slug={slug} kind="locations" ar={false} />;
}
