// Content types and fallback copy shared by the White Label Coffee and
// White Label Powdered Drinks pages (see white-label-coffee-page-data.ts and
// white-label-powdered-drinks-page-data.ts). Dec 2026, round 3 of Zoe's
// feedback: formats and innovation/development now appear on the powdered
// drinks page (innovation moved off the coffee page entirely), and each
// page ends in a pair of CTA cards instead of two stacked bands.

export type StepData = { title: string; body: string };
export type InnovationCardData = { title: string; body: string; tags?: string[] };
export type FormatData = { name: string; idealFor: string; typicalUses: string };
export type CtaCardData = { heading?: string; body?: string; ctaLabel?: string; href?: string; featured?: boolean };

export type InnovationBlockSection = {
  _key: string;
  _type: "innovationBlock";
  hidden?: boolean;
  heading?: string;
  cards?: InnovationCardData[];
  process?: StepData[];
};
export type FormatsBlockSection = {
  _key: string;
  _type: "formatsBlock";
  hidden?: boolean;
  heading?: string;
  intro?: string;
  formats?: FormatData[];
  note?: string;
};
export type CtaPairBlockSection = { _key: string; _type: "ctaPairBlock"; hidden?: boolean; cards?: CtaCardData[] };

export function formatsFallback(key: string): FormatsBlockSection {
  return {
    _key: key,
    _type: "formatsBlock",
    heading: "The right pack for every channel",
    intro:
      "A great product needs the right pack. We fill coffee and powdered drinks into a wide range of formats, from single-serve sticks for the hotel tray to bulk catering packs for busy kitchens and vending machines, so your range works wherever your customers buy and drink.",
    formats: [
      { name: "Pouches", idealFor: "Retail, online, food service", typicalUses: "Ground and whole bean coffee, hot chocolate, functional blends" },
      { name: "Cans & tins", idealFor: "Premium retail, gifting", typicalUses: "Hot chocolate, speciality instant, luxury coffee" },
      { name: "Tubes", idealFor: "Retail, gifting, wellness", typicalUses: "Hot chocolate, functional drinks, sampling ranges" },
      { name: "Boxes & cartons", idealFor: "Retail, multipacks, food service", typicalUses: "Sachet and stick multipacks, gift sets" },
      { name: "Single-portion sticks & sachets", idealFor: "Hotels, hospitality, travel, vending, sampling", typicalUses: "Instant coffee, hot chocolate, whitener, functional drinks" },
      { name: "Consumer sizes", idealFor: "Supermarkets, convenience, online", typicalUses: "Everyday shelf packs" },
      { name: "Catering sizes", idealFor: "Cafés, contract catering, vending, wholesale", typicalUses: "Bulk coffee and powders" },
    ],
    note: "We'll recommend options based on channel, shelf life, price point and sustainability goals.",
  };
}

export function innovationFallback(key: string): InnovationBlockSection {
  return {
    _key: key,
    _type: "innovationBlock",
    heading: "New flavours, consistent taste",
    cards: [
      {
        title: "Creating new & on-trend flavours",
        body: "Seasonal & limited editions, dessert flavours, better-for-you options, functional & wellness drinks, iced & cold serve, flavoured matcha.",
        tags: [
          "Seasonal & limited editions",
          "Dessert flavours",
          "Better-for-you options",
          "Functional & wellness drinks",
          "Iced & cold serve",
          "Flavoured matcha",
        ],
      },
      {
        title: "Matching your existing flavour profile",
        body: "We match taste, colour, aroma and mouthfeel of your current product, lock it in as a fixed spec, and check it batch by batch.",
      },
    ],
    process: [
      { title: "Brief", body: "Tell us what you're looking for: a new concept, a reformulation or a match" },
      { title: "Development", body: "We create initial recipes and sample blends" },
      { title: "Tasting and refinement", body: "We work through feedback with you until it's right" },
      { title: "Specification sign-off", body: "The final recipe is documented and approved" },
      { title: "Launch and consistency", body: "We move into production with quality checks on every batch" },
    ],
  };
}
