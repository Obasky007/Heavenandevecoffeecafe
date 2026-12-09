import type { Metadata } from "next";
import { FullMenu } from "@/components/site/FullMenu";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Full Menu | Heaven & Eve Coffee Café",
  description:
    "Explore the coffee, breakfast, light bites, mains and pasta at Heaven & Eve Coffee Café in Ketu, Lagos.",
  alternates: {
    canonical: "/menu",
  },
  openGraph: {
    title: "The Full Menu — Heaven & Eve Coffee Café",
    description:
      "Coffee, food and good moments at Heaven & Eve Coffee Café, Ketu, Lagos.",
    url: `${site.url}/menu`,
  },
};

export default function MenuPage() {
  return <FullMenu />;
}
