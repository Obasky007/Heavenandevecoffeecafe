"use client";

import { Instagram, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";
import { XBrandIcon } from "./XBrandIcon";

const NAV = [
  { label: "Home", href: "#top" },
  { label: "Menu", href: "/menu" },
  { label: "Our Space", href: "#space" },
  { label: "Visit", href: "#visit" },
];

export function Footer() {
  return (
    <footer className="relative bg-paper grain border-t hairline">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-20 md:pt-28 pb-10">
        {/* Top — oversized brand mark + tagline */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 pb-14 border-b hairline">
            <div>
              <Image
                src="/heaven-eve-logo.png"
                alt="Heaven & Eve Coffee Café logo"
                width={192}
                height={192}
                className="h-32 w-32 object-contain md:h-40 md:w-40"
              />
              <p className="mt-6 text-[0.7rem] tracking-[0.28em] uppercase text-mocha">
                Coffee · Food · Good moments
              </p>
            </div>
            <div className="md:text-right">
              <p className="font-serif italic text-coffee text-lg md:text-xl max-w-xs leading-snug">
                {site.tagline}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Middle — columns */}
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-10 py-12 md:py-14">
          {/* Navigation */}
          <Reveal className="col-span-6 md:col-span-3">
            <p className="text-[0.65rem] tracking-[0.28em] uppercase text-mocha mb-5">
              Navigation
            </p>
            <ul className="space-y-3">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="link-underline text-espresso/85 text-sm md:text-[0.95rem] font-light"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Social */}
          <Reveal
            delay={0.08}
            className="col-span-6 md:col-span-3 md:col-start-5"
          >
            <p className="text-[0.65rem] tracking-[0.28em] uppercase text-mocha mb-5">
              Social
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex max-w-full items-center gap-2 link-underline text-espresso/85 text-sm md:text-[0.95rem] font-light"
                >
                  <Instagram
                    className="w-7 h-7 rounded-full border border-clay/30 bg-clay/10 p-1.5 text-clay transition-transform duration-300 group-hover:scale-105"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  <span className="break-all">{site.social.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.social.x}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex max-w-full items-center gap-2 link-underline text-espresso/85 text-sm md:text-[0.95rem] font-light"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-clay/30 bg-clay/10 p-1.5 text-clay transition-transform duration-300 group-hover:scale-105">
                    <XBrandIcon className="h-full w-full" />
                  </span>
                  <span className="break-all">{site.social.xHandle}</span>
                </a>
              </li>
            </ul>
          </Reveal>

          {/* Location */}
          <Reveal
            delay={0.16}
            className="col-span-12 md:col-span-3 md:col-start-9"
          >
            <p className="text-[0.65rem] tracking-[0.28em] uppercase text-mocha mb-5">
              Find Us
            </p>
            <address className="not-italic text-espresso/85 text-sm md:text-[0.95rem] font-light leading-relaxed">
              {site.location.line1}
              <br />
              {site.location.line2}
              <br />
              {site.location.district}, {site.location.city}
              <br />
              {site.location.country}
            </address>
            <a
              href={site.maps.directions}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-1.5 mt-4 text-[0.7rem] tracking-[0.2em] uppercase text-espresso link-underline"
            >
              Directions
              <ArrowUpRight
                className="w-3 h-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </Reveal>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-4 pt-8 border-t hairline text-[0.65rem] tracking-[0.18em] uppercase text-mocha">
          <p>© {new Date().getFullYear()} Heaven &amp; Eve Coffee Café</p>
          <p className="font-light normal-case tracking-normal text-coffee/70 italic">
            A small café on the Lagos mainland.
          </p>
          <p>Ketu · Alapere · Lagos</p>
        </div>
      </div>
    </footer>
  );
}
