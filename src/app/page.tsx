"use client";

import { useState } from "react";
import { Navigation } from "@/components/site/Navigation";
import { Hero } from "@/components/site/Hero";
import { BrandIntro } from "@/components/site/BrandIntro";
import { Signature } from "@/components/site/Signature";
import { MenuPreview } from "@/components/site/MenuPreview";
import { TheSpace } from "@/components/site/TheSpace";
import { Social } from "@/components/site/Social";
import { Visit } from "@/components/site/Visit";
import { Footer } from "@/components/site/Footer";
import { site } from "@/lib/site";

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: site.fullLegalName,
  url: site.url,
  logo: `${site.url}/heaven-eve-logo.png`,
  sameAs: [site.social.instagram, site.social.x],
};

export default function Home() {
  const [heroRevealed, setHeroRevealed] = useState(false);

  return (
    <main className="min-h-screen flex flex-col bg-paper text-espresso relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navigation revealed={heroRevealed} />
      <Hero onReveal={() => setHeroRevealed(true)} />
      <MenuPreview />
      <BrandIntro />
      <Signature />
      <TheSpace />
      <Social />
      <Visit />
      <Footer />
    </main>
  );
}
