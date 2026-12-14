"use client";

import { ArrowUpRight, Instagram } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { XBrandIcon } from "./XBrandIcon";

const PLATFORMS = [
  {
    name: "Instagram",
    handle: site.social.instagramHandle,
    href: site.social.instagram,
    description: "Photos and moments from the café.",
  },
  {
    name: "X",
    handle: site.social.xHandle,
    href: site.social.x,
    description: "Updates from Heaven & Eve.",
  },
];

export function Social() {
  return (
    <section
      id="social"
      className="relative bg-paper grain py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-12 gap-y-8 md:gap-x-10 mb-12 md:mb-16">
          <Reveal className="col-span-12 md:col-span-8">
            <div className="eyebrow flex items-center gap-4 mb-6">
              <span className="text-mocha">— 05</span>
              <span className="w-10 h-px bg-mocha/40" />
              <span>Social</span>
            </div>
            <h2 className="font-serif font-semibold text-espresso leading-[1.02] tracking-tight text-[2.2rem] sm:text-5xl md:text-6xl lg:text-[4.2rem] max-w-[14ch]">
              Keep up with{" "}
              <span className="italic font-light text-clay">Heaven &amp; Eve.</span>
            </h2>
          </Reveal>
          <Reveal
            delay={0.08}
            className="col-span-12 md:col-span-4 self-end"
          >
            <p className="text-espresso/70 text-sm md:text-base leading-[1.7] font-light">
              Follow us on Instagram and X for café updates, new photos, and
              daily moments.
            </p>
          </Reveal>
        </div>

        <Stagger className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PLATFORMS.map(({ name, handle, href, description }) => (
            <StaggerItem key={name}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Visit ${name} profile ${handle}`}
                className="group flex h-full items-center gap-5 rounded-[1.25rem] border hairline bg-paper/50 p-5 transition-colors duration-300 hover:bg-paper md:p-7"
              >
                <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full border border-clay/25 bg-clay/10 text-clay transition-transform duration-300 group-hover:scale-105">
                  {name === "Instagram" ? (
                    <Instagram className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                  ) : (
                    <XBrandIcon className="h-5 w-5" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.65rem] uppercase tracking-[0.25em] text-mocha">
                    {name}
                  </span>
                  <span className="mt-1 block truncate font-serif text-xl text-espresso md:text-2xl">
                    {handle}
                  </span>
                  <span className="mt-1 block text-sm font-light text-espresso/65">
                    {description}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-5 w-5 flex-shrink-0 text-coffee transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
