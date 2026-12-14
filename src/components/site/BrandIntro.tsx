"use client";

import { IMG } from "@/lib/images";
import { Reveal } from "./Reveal";

export function BrandIntro() {
  return (
    <section
      className="relative bg-paper grain py-20 md:py-32"
      aria-label="About Heaven & Eve"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Eyebrow */}
        <Reveal>
          <div className="eyebrow flex items-center gap-4 mb-12 md:mb-16">
            <span className="text-mocha">— 02</span>
            <span className="w-10 h-px bg-mocha/40" />
            <span>The Café</span>
          </div>
        </Reveal>

        {/* Editorial split — image left, statement + detail right */}
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-8">
          {/* Large image — left, full height */}
          <Reveal
            as="figure"
            className="col-span-12 md:col-span-7 img-hover relative aspect-[5/6] md:aspect-[4/5] md:row-span-2 bg-paper"
          >
            <img
              src={IMG.brandLarge}
              alt="A corner of the café — warm wood, plants, and the kind of light you want to sit in"
              className="w-full h-full object-cover"
              loading="lazy"
              data-cursor="image"
            />
            {/* Floating tag on image */}
            <figcaption className="absolute top-4 left-4 text-bone text-[0.6rem] tracking-[0.25em] uppercase">
              <span className="rounded-full bg-espresso/55 backdrop-blur-sm px-3 py-1.5">
                The room · Ketu
              </span>
            </figcaption>
          </Reveal>

          {/* Statement — top right */}
          <div className="col-span-12 md:col-span-5 md:pl-6">
            <Reveal>
              <h2 className="font-serif font-semibold text-espresso leading-[1.02] tracking-tight text-[2rem] sm:text-4xl md:text-[2.7rem] lg:text-[3.2rem] xl:text-[3.6rem] break-words">
                Made for slow mornings, good conversations and{" "}
                <span className="italic font-light text-coffee">
                  coffee worth
                </span>{" "}
                <span className="italic font-light text-coffee">
                  staying for.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.12} className="mt-8 md:mt-10">
              <p className="text-espresso/80 text-base md:text-[1.02rem] leading-[1.7] font-light">
                Heaven & Eve is a small, hidden café on the Lagos mainland —
                the kind of place you stumble into on a quiet street in Alapere
                and end up staying two hours longer than you planned.
              </p>
              <p className="mt-4 text-espresso/70 text-sm md:text-base leading-[1.7] font-light">
                We pull careful espresso, plate breakfast like it matters, and
                keep the room warm enough that you don&rsquo;t want to leave.
              </p>
            </Reveal>
          </div>

          {/* Bottom row — detail image + brand mark */}
          <div className="col-span-12 md:col-span-5 md:pl-6 flex flex-col">
            {/* Small detail image — parallax */}
            <Reveal
              as="figure"
              className="img-hover relative aspect-[4/3] bg-paper md:-mt-10 md:ml-12"
              delay={0.08}
            >
              <img
                src={IMG.brandSmall}
                alt="Coffee, close — the thing we actually came for"
                className="w-full h-full object-cover"
                loading="lazy"
                data-cursor="image"
              />
            </Reveal>

            {/* Brand mark */}
            <Reveal
              delay={0.2}
              className="mt-8 md:mt-10 flex items-center gap-5 md:items-end"
            >
              <span className="font-serif italic text-coffee text-lg md:text-xl">
                Heaven & Eve
              </span>
              <span className="h-px flex-1 bg-coffee/30 max-w-[100px]" />
              <span className="text-[0.65rem] tracking-[0.28em] uppercase text-mocha">
                Lagos, NG
              </span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
