import { IMG } from "./images";

export type MenuItem = {
  name: string;
  price?: string;
};

export type MenuCategory = {
  name: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
  items: MenuItem[];
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    name: "Coffee & drinks",
    eyebrow: "From the coffee bar",
    description:
      "A thoughtful pour, something chilled, or a little treat in your cup.",
    image: IMG.menuLatte,
    imageAlt: "Latte served in a ceramic cup",
    items: [
      { name: "Latte", price: "₦6,000" },
      { name: "Ice Chocolate", price: "₦6,500" },
      { name: "Chapman Drink", price: "₦6,500" },
      { name: "Iced Matcha Latte", price: "₦10,000" },
      { name: "Oreo Milkshake", price: "₦10,000" },
      { name: "Strawberry Milkshake", price: "₦10,000" },
      { name: "Heaven & Eve Espresso Affogato", price: "₦16,000" },
      { name: "Chemex brew" },
      { name: "Iced coffee" },
      { name: "Flavoured teas" },
      { name: "Juices" },
      { name: "Smoothies" },
    ],
  },
  {
    name: "Breakfast & light bites",
    eyebrow: "For slow mornings",
    description:
      "Easy favourites for a gentle start, a little pause, or a plate to share.",
    image: IMG.menuBreakfast,
    imageAlt: "Breakfast spread photographed on a café table",
    items: [
      { name: "Butter toast / bread toast", price: "₦5,000" },
      { name: "Pancake", price: "₦5,000" },
      { name: "Waffles", price: "₦5,500" },
      { name: "French fries", price: "₦6,000" },
      { name: "Egg sauce sandwich", price: "₦8,000" },
      { name: "Chicken mayo sandwich", price: "₦8,000" },
      { name: "Crispy yam and egg sauce", price: "₦9,000" },
      { name: "Heaven & Eve tapioca", price: "₦9,000" },
      { name: "Bean cake & pap" },
      { name: "Yamarita" },
      { name: "Pastries" },
    ],
  },
  {
    name: "Mains & pasta",
    eyebrow: "For the appetite",
    description:
      "Comforting plates made for settling in and taking your time.",
    image: IMG.menuBreakfast2,
    imageAlt: "A freshly prepared café meal served at the table",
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
