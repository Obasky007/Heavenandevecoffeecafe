"use client";

import { site } from "@/lib/site";
import { Reveal } from "./Reveal";
import { MagneticCTA } from "./Magnetic";

export function MenuPreview() {
  return (
    <section
      id="menu"
      className="relative bg-bone grain py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-12 gap-y-8 md:gap-x-10 mb-12 md:mb-16">
          <Reveal className="col-span-12 md:col-span-8">
            <div className="eyebrow flex items-center gap-4 mb-6">
              <span className="text-mocha">— 03</span>
              <span className="w-10 h-px bg-mocha/40" />
              <span>The Menu</span>
            </div>
            <h2 className="font-serif font-semibold text-espresso leading-[1.02] tracking-tight text-[2.2rem] sm:text-5xl md:text-6xl lg:text-[4.2rem] max-w-[14ch]">
              Something good is{" "}
              <span className="italic font-light text-clay">always brewing.</span>
            </h2>
          </Reveal>
          <Reveal
            delay={0.08}
            className="col-span-12 md:col-span-4 self-end"
          >
            <p className="text-espresso/70 text-sm md:text-base leading-[1.7] font-light">
              Our menu changes with the day. Visit us to see what&rsquo;s
              available and get the latest prices.
            </p>
          </Reveal>
        </div>

        <Reveal className="rounded-3xl border hairline bg-paper/50 p-6 md:p-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="text-[0.65rem] uppercase tracking-[0.25em] text-mocha">
                Today&rsquo;s selection
              </p>
              <h3 className="mt-3 font-serif text-2xl text-espresso md:text-3xl">
                Ask us what&rsquo;s on the counter.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-espresso/65">
                We share current menu items and prices directly, so you get the
                latest details before you visit.
              </p>
              <p className="mt-4 text-xs text-mocha">
                {site.averageSpendNote}
              </p>
            </div>

            <MagneticCTA href="#visit" variant="solid" cursorLabel="VISIT">
              Visit for today&rsquo;s selection
            </MagneticCTA>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
