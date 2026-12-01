import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "La'Reina Divine Desserts",
  tagline: "Made to order cinnamon rolls, cheesecakes and custom cakes in Toronto and the GTA.",
  category: "Cinnamon rolls, cheesecakes and cakes",
  schemaType: "Bakery",
  area: "Toronto and the GTA, ON",
  siteUrl: "https://lareina-divine-desserts-ca.vercel.app",

  theme: {
    preset: "bakery-pastel",
    colors: { accent: "#e0709a" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Made to order in Toronto and the GTA",
    headline: "Cinnamon rolls, cheesecakes and custom cakes",
    subhead: "La'Reina Divine Desserts makes fresh, made to order cinnamon rolls, cheesecakes and custom cakes in Toronto and the GTA. Pre orders are taken Monday to Friday, with pickup and meet ups every Saturday, as posted. Order through the order form, or send an Instagram message.",
    primaryCta: { label: "Order now", href: "https://docs.google.com/forms/d/e/1FAIpQLScNH2_tUqiQhPstBJFxlBSLrxWyCjECRr2FaoISdry0oaQg2Q/viewform" },
    images: [
      { src: "/images/post-3.jpg", alt: "Cinnamon rolls topped with Biscoff cookies from La'Reina Divine Desserts", width: 720, height: 960 },
      { src: "/images/post-4.jpg", alt: "Cinnamon rolls topped with Oreo cookies from La'Reina Divine Desserts", width: 720, height: 960 },
      { src: "/images/post-8.jpg", alt: "A strawberry crunch cinnamon roll from La'Reina Divine Desserts", width: 720, height: 960 },
    ],
    secondaryCta: { label: "See the treats", href: "#gallery" },
  },

  highlights: [
    "Cinnamon rolls in boxes of 4, 6, 12 and 24",
    "Cheesecakes and cheesecake slices",
    "Custom cakes",
    "Pre orders Monday to Friday, pickup Saturdays",
  ],

  about: {
    title: "Welcome to La'Reina Divine Desserts",
    body: [
      "La'Reina Divine Desserts is a Toronto made to order dessert brand known for soft, gooey cinnamon rolls, plus cheesecakes, cheesecake slices and custom cakes. The Instagram bio lists the business as food handler certified and accepting orders in Toronto and the GTA, with the tagline Taste The Love.",
      "A November 18 post introduced a Christmas menu with two new festive flavours. Pre orders are Monday to Friday, with pickup and meet ups every Saturday, as posted. Order through the order form, or call or text 437-667-4288.",
    ],
    image: { src: "/images/post-3.jpg", alt: "Cinnamon rolls topped with Biscoff cookies from La'Reina Divine Desserts", width: 720, height: 960 },
  },

  menu: {
    label: "Menu",
    title: "What we make",
    variant: "list",
    showPrices: false,
    priceNote: "Prices below were listed on the order form on November 20, 2026, in CAD, and may change.",
    groups: [
      {
        title: "Cinnamon rolls",
        items: [
          { name: "Boxes of cinnamon rolls", description: "Listed on the order form as a box of 4 at $30, a box of 6 at $48, a box of 12 at $94, and a box of 24 at $185." },
          { name: "Flavours on the order form", description: "Plain, Biscoff, Oreo, White Chocolate Peppermint and Hot Cocoa Marshmallow, as listed in November 2026." },
          { name: "Strawberry crunch cinnamon roll", description: "Introduced in an August 27 post." },
        ],
      },
      {
        title: "Cheesecakes and cakes",
        items: [
          { name: "Cheesecakes and cheesecake slices", description: "Biscoff and s'mores cheesecake slices were posted in July and August. A 50% non refundable deposit was posted for cheesecake slice pre orders." },
          { name: "Custom cakes", description: "A custom cake was posted on November 5." },
        ],
      },
    ],
    footnote: "Pre orders are Monday to Friday, with pickup and meet ups every Saturday, as posted. The pickup area is confirmed after an order is accepted, per the order form.",
  },

  gallery: {
    title: "Recent treats",
    items: [
      { src: "/images/post-3.jpg", width: 720, height: 960, alt: "Cinnamon rolls topped with Biscoff cookies from La'Reina Divine Desserts", caption: "Biscoff cinnamon rolls", href: "https://www.instagram.com/p/DfoAZRGIb1D/" },
      { src: "/images/post-4.jpg", width: 720, height: 960, alt: "Cinnamon rolls topped with Oreo cookies from La'Reina Divine Desserts", caption: "Oreo cinnamon rolls", href: "https://www.instagram.com/p/DfoATJhIS9x/" },
      { src: "/images/post-8.jpg", width: 720, height: 960, alt: "A strawberry crunch cinnamon roll from La'Reina Divine Desserts", caption: "Strawberry crunch cinnamon roll", href: "https://www.instagram.com/p/DcjWTf-EeKI/" },
      { src: "/images/post-11.jpg", width: 720, height: 960, alt: "A Biscoff cheesecake slice from La'Reina Divine Desserts", caption: "A Biscoff cheesecake slice", href: "https://www.instagram.com/p/DbRQ8u4FNKF/" },
      { src: "/images/post-12.jpg", width: 720, height: 960, alt: "A s'mores cheesecake slice from La'Reina Divine Desserts", caption: "A s'mores cheesecake slice", href: "https://www.instagram.com/p/DbRQ1mDlIl7/" },
      { src: "/images/post-5.jpg", width: 1080, height: 1440, alt: "A pink custom cake from La'Reina Divine Desserts", caption: "A pink custom cake", href: "https://www.instagram.com/p/DfX-81Om_Up/" },
      { src: "/images/post-1.jpg", width: 1080, height: 1350, alt: "The Christmas menu graphic from La'Reina Divine Desserts", caption: "The Christmas menu", href: "https://www.instagram.com/p/Df5d21otP1O/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "lareina_divine_desserts",
    embeds: ["https://www.instagram.com/p/Df5d21otP1O/", "https://www.instagram.com/p/DfoAZRGIb1D/", "https://www.instagram.com/p/DcjWTf-EeKI/"],
  },

  order: {
    label: "How to order",
    title: "Order cinnamon rolls and desserts",
    intro: "Order through the order form, or send an Instagram message. Pre orders are Monday to Friday, with pickup and meet ups every Saturday. You can also call or text 437-667-4288.",
    headerCtaLabel: "Order now",
    dmMessage: "Hi La'Reina Divine Desserts! I would like to order.\nDate needed:\nCinnamon rolls, cheesecake or cake:\nFlavour and quantity:",
    links: [
      { label: "Order now", href: "https://docs.google.com/forms/d/e/1FAIpQLScNH2_tUqiQhPstBJFxlBSLrxWyCjECRr2FaoISdry0oaQg2Q/viewform" },
      { label: "Message on Instagram", href: "https://ig.me/m/lareina_divine_desserts" },
    ],
    note: "Pre orders Monday to Friday, pickup and meet ups every Saturday, as posted.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "Use the order form, or send an Instagram message. You can also call or text 437-667-4288, as listed in the Instagram bio." },
    { q: "When are pickups?", a: "A November 11 post said pre orders are Monday to Friday, with pickups and meet ups every Saturday." },
    { q: "Is a deposit required?", a: "August posts for cheesecake slice pre orders said a 50% non refundable deposit is required." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto and the GTA, ON",
    phone: "437-667-4288",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/lareina_divine_desserts/" },
    ],
  },

  seo: {
    title: "La'Reina Divine Desserts | Cinnamon rolls and cheesecakes in Toronto",
    description: "Made to order cinnamon rolls, cheesecakes and custom cakes in Toronto and the GTA. Pre orders Monday to Friday, pickup and meet ups Saturdays. Order online or by Instagram DM.",
    keywords: ["La'Reina Divine Desserts", "cinnamon rolls Toronto", "cheesecake Toronto", "custom cakes GTA"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
