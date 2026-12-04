import { Cursor } from "@/components/site/Cursor";
import { Navigation } from "@/components/site/Navigation";
import { Hero } from "@/components/site/Hero";
import { BrandIntro } from "@/components/site/BrandIntro";
import { Signature } from "@/components/site/Signature";
import { MenuPreview } from "@/components/site/MenuPreview";
import { TheSpace } from "@/components/site/TheSpace";
import { Social } from "@/components/site/Social";
import { Visit } from "@/components/site/Visit";
import { Footer } from "@/components/site/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-bone text-espresso relative">
      <Cursor />
      <Navigation />
      <Hero />
      <BrandIntro />
      <Signature />
      <MenuPreview />
      <TheSpace />
      <Social />
      <Visit />
      <Footer />
    </main>
  );
}
