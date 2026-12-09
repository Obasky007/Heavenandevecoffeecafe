"use client";

import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

const MENU_CATEGORIES = [
  {
    name: "Coffee & drinks",
    items: [
      { name: "Latte", price: "₦6,000" },
      { name: "Ice Chocolate", price: "₦6,500" },
      { name: "Chapman Drink", price: "₦6,500" },
      { name: "Iced Matcha Latte", price: "₦10,000" },
      { name: "Oreo Milkshake", price: "₦10,000" },
      { name: "Strawberry Milkshake", price: "₦10,000" },
      { name: "Heaven & Eve Espresso Affogato", price: "₦16,000" },
      { name: "Chemex brew, iced coffee, flavoured teas, juices & smoothies" },
    ],
  },
  {
    name: "Breakfast & light bites",
    items: [
      { name: "Butter toast / bread toast", price: "₦5,000" },
      { name: "Pancake", price: "₦5,000" },
      { name: "Waffles", price: "₦5,500" },
      { name: "French fries", price: "₦6,000" },
      { name: "Egg sauce sandwich", price: "₦8,000" },
      { name: "Chicken mayo sandwich", price: "₦8,000" },
      { name: "Crispy yam and egg sauce", price: "₦9,000" },
      { name: "Heaven & Eve tapioca", price: "₦9,000" },
      { name: "Bean cake & pap, yamarita and pastries" },
    ],
  },
  {
    name: "Mains & pasta",
    items: [
      { name: "Heaven & Eve noodles", price: "₦6,000" },
      { name: "Big crispy chicken", price: "₦8,000" },
      { name: "Creamy pasta", price: "₦11,000" },
      { name: "Stir fry pasta & chicken", price: "₦13,000" },
      { name: "Jambalaya pasta", price: "₦13,000" },
      { name: "Stir fry pasta & turkey", price: "₦15,000" },
      { name: "Pomodoro seafood", price: "₦19,000" },
    ],
  },
];

export function MenuPreview() {
  return (
    <section
      id="menu"
      className="relative bg-bone grain py-24 md:py-36"
      aria-labelledby="menu-heading"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 grid grid-cols-12 gap-y-8 md:mb-16 md:gap-x-10">
          <Reveal className="col-span-12 md:col-span-8">
            <div className="eyebrow mb-6 flex items-center gap-4">
              <span className="text-mocha">— 03</span>
              <span className="h-px w-10 bg-mocha/40" />
              <span>From the counter</span>
            </div>
            <h2
              id="menu-heading"
              className="max-w-[14ch] font-serif text-[2.2rem] font-semibold leading-[1.02] tracking-tight text-espresso sm:text-5xl md:text-6xl lg:text-[4.2rem]"
            >
              Good things,{" "}
              <span className="font-light italic text-clay">brewed fresh.</span>
            </h2>
          </Reveal>
          <Reveal
            delay={0.08}
            className="col-span-12 self-end md:col-span-4"
          >
            <p className="text-sm font-light leading-[1.7] text-espresso/70 md:text-base">
              Come for coffee, stay for a bite. Ask us what&rsquo;s on the menu
              today.
            </p>
          </Reveal>
        </div>

        <div className="overflow-hidden rounded-3xl border hairline bg-paper/50">
          <div className="flex flex-col gap-3 border-b hairline px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-9">
            <div>
              <p className="text-[0.65rem] uppercase tracking-[0.25em] text-mocha">
                At the counter
              </p>
              <p className="mt-1 font-serif text-xl text-espresso md:text-2xl">
                Coffee, food &amp; a little time to yourself.
              </p>
            </div>
            <span className="w-fit rounded-full border border-clay/25 bg-clay/10 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.16em] text-coffee">
              Coffee · Food · Treats
            </span>
          </div>

          <Stagger className="grid grid-cols-1 gap-6 px-6 py-6 md:grid-cols-2 md:px-9 lg:grid-cols-3">
            {MENU_CATEGORIES.map((category) => (
              <StaggerItem key={category.name}>
                <article className="h-full rounded-2xl border hairline bg-bone/70 p-5 md:p-6">
                  <h3 className="mb-4 border-b hairline pb-3 font-serif text-xl text-espresso md:text-2xl">
                    {category.name}
                  </h3>
                  <ul className="space-y-3">
                    {category.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-start justify-between gap-3 text-sm"
                      >
                        <span className="font-light leading-relaxed text-espresso/80">
                          {item.name}
                        </span>
                        {item.price && (
                          <span className="shrink-0 text-xs font-medium text-coffee">
                            {item.price}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-9">
            <p className="max-w-2xl text-xs font-light leading-relaxed text-mocha">
              Menu availability and prices may change. Check with us for the
              latest selection.
            </p>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex shrink-0 items-center gap-2 text-[0.68rem] uppercase tracking-[0.17em] text-espresso"
            >
              Ask us on Instagram
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
