import { sanityFetch } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import { WHITE_LABEL_POWDERED_DRINKS_PAGE_QUERY } from "@/sanity/lib/queries";
import {
  formatsFallback,
  innovationFallback,
  type FormatsBlockSection,
  type InnovationBlockSection,
  type CtaPairBlockSection,
} from "@/lib/white-label-shared";

export type ChannelData = { name: string; icon: string };

// New (Nov 2026, round 2 of Zoe's Private Label Coffee feedback). George
// confirmed a dedicated page: "no search volume for it so it won't be
// traffic driving but might add value/make CFG seem larger/more well
// established". Sourced from the client's own "White label copy" brief
// doc, which has a full parallel "Private label powdered drinks" section
// (its own intro, "what we blend" list, "who we work with" channels and
// closing CTA) that had never made it onto the site - only a one-line
// cross-sell blurb on the coffee page.
//
// Two differences from how the coffee page reads its own matching brief
// section, both because the source material is genuinely thinner here:
// - "Who we work with" lists channels with no per-channel description
//   (unlike coffee's sectors, each of which has a line of body copy), so
//   ChannelData has no body field - see channelsBlock in page.tsx.
// - "How we partner" is two paragraphs of prose, not a numbered sequence
//   like coffee's "How it works" - folded into the intro paragraphs below
//   rather than forcing it into a step list the brief doesn't support.
// Formats and Innovation & blend development aren't repeated here either
// - see the comment on this page's Sanity schema
// (whiteLabelPowderedDrinksPage.ts) for why.
export type IntroBlockSection = { _key: string; _type: "introBlock"; hidden?: boolean; paragraphs?: string[]; image?: string };
export type OfferBlockSection = { _key: string; _type: "offerBlock"; hidden?: boolean; heading?: string; bullets?: string[]; image?: string };
export type ChannelsBlockSection = { _key: string; _type: "channelsBlock"; hidden?: boolean; heading?: string; channels?: ChannelData[] };
export type HowWePartnerBlockSection = { _key: string; _type: "howWePartnerBlock"; hidden?: boolean; heading?: string; paragraphs?: string[] };
export type ScaleStatsBlockSection = { _key: string; _type: "scaleStatsBlock"; hidden?: boolean; heading?: string; intro?: string };

export type WhiteLabelPowderedDrinksSection =
  | IntroBlockSection
  | OfferBlockSection
  | ChannelsBlockSection
  | HowWePartnerBlockSection
  | FormatsBlockSection
  | InnovationBlockSection
  | ScaleStatsBlockSection
  | CtaPairBlockSection;

export type WhiteLabelPowderedDrinksPageContent = {
  hero: { subtext?: string; image?: string; ctaLabel?: string };
  sections: WhiteLabelPowderedDrinksSection[];
};

// Fallback copy drawn verbatim from the client's "White label copy"
// brief (Nov 2026), used only if Sanity is unreachable/empty. One line
// dropped rather than invented: the brief's own "Malted, chai and comfort
// drinks [confirm range]" is flagged by the client as unconfirmed, so
// it's left off the list below until George/Zoe confirm it - see the
// chat for this flagged back. "Whte chocolate" in the brief is corrected
// to "White chocolate" as an evident typo, not a content change.
const FALLBACK: WhiteLabelPowderedDrinksPageContent = {
  hero: {
    subtext:
      "We blend and pack powdered beverages for brands, retailers and operators who want quality soluble drinks under their own name.",
    image: "/photo-produce-powdered.jpg",
    ctaLabel: "Talk to us about powdered drinks",
  },
  sections: [
    {
      _key: "fallback-intro",
      _type: "introBlock",
      paragraphs: [
        "Through Dutch Maid, Innainstant and Evolving State, we already make instant coffee, hot chocolate, toppings and functional drinks every day — and we bring that same expertise to your range.",
      ],
      image: "/photo-brand-dutch-maid.jpg",
    },
    {
      _key: "fallback-offer",
      _type: "offerBlock",
      heading: "What we blend",
      bullets: [
        "Hot chocolate — classic, luxury, reduced sugar and flavoured, across white, milk and dark chocolate",
        "Instant and speciality coffee mixes — cappuccino, latte, mocha and flavoured coffees",
        "Milk, whitener and cappuccino topping",
        "Chai",
        "Frappé, milkshake and iced drink bases",
        "Functional and wellness blends — protein, mushroom, adaptogen, vitamin and collagen drinks",
        "Matcha — pure & natural, and blends flavoured with on-trend seasonal flavours all year round",
        "Beverage ingredients — bases and blends for high volume operators",
      ],
    },
    {
      _key: "fallback-channels",
      _type: "channelsBlock",
      heading: "Our powdered drinks are made for every channel",
      channels: [
        { name: "Grocery & convenience retail", icon: "Storefront" },
        { name: "Coffee shop chains", icon: "Coffee" },
        { name: "Hospitality & food service", icon: "ForkKnife" },
        { name: "Vending operators", icon: "Package" },
        { name: "Wholesale & cash & carry", icon: "Warehouse" },
        { name: "Direct-to-consumer & online brands", icon: "Gift" },
      ],
    },
    {
      _key: "fallback-how-we-partner",
      _type: "howWePartnerBlock",
      heading: "How we partner",
      paragraphs: [
        "We make private label straightforward. Choose from proven recipes already in production for the fastest route to market, adapt one to give it your own character, or develop something entirely new with our team. We look after the formulation, ingredient sourcing, nutritional and allergen information, blending, packing and quality checks, so you get a finished product that's ready for shelf, counter or machine.",
        "Operationally, we're known for being responsive. As a family-rooted business with group-level capability, we can react quickly to new briefs and changing demand without compromising on quality or consistency.",
      ],
    },
    formatsFallback("fallback-formats"),
    innovationFallback("fallback-innovation"),
    {
      _key: "fallback-scale-stats",
      _type: "scaleStatsBlock",
      heading: "Backed by group scale",
      intro: "Part of the wider Clady Food Group, with the manufacturing footprint and track record to back a powdered drinks launch of any size.",
    },
    {
      _key: "fallback-cta-pair",
      _type: "ctaPairBlock",
      cards: [
        {
          heading: "We also roast and pack private label coffee",
          body: "Whole bean, ground and instant coffee, roasted fresh to order and built to your brief.",
          ctaLabel: "See private label coffee",
          href: "/private-label/coffee",
        },
        {
          heading: "Talk to us about powdered drinks",
          body: "Your recipe, our blending and packing lines — a proven range fast, or something entirely your own.",
          ctaLabel: "Get in touch",
          href: "/contact",
          featured: true,
        },
      ],
    },
  ],
};

type RawSection = Record<string, unknown> & { _key: string; _type: string };

type SanityDoc = {
  hero?: { subtext?: string; image?: unknown; ctaLabel?: string };
  sections?: RawSection[];
};

function resolveSection(raw: RawSection): WhiteLabelPowderedDrinksSection {
  if (raw._type === "introBlock") {
    const image = raw.image;
    return { ...(raw as unknown as IntroBlockSection), image: image ? urlForImage(image).width(1200).url() : undefined };
  }
  if (raw._type === "offerBlock") {
    const image = raw.image;
    return { ...(raw as unknown as OfferBlockSection), image: image ? urlForImage(image).width(1200).url() : undefined };
  }
  return raw as unknown as WhiteLabelPowderedDrinksSection;
}

export async function getWhiteLabelPowderedDrinksPageContent(): Promise<WhiteLabelPowderedDrinksPageContent> {
  try {
    const doc = await sanityFetch<SanityDoc | null>(WHITE_LABEL_POWDERED_DRINKS_PAGE_QUERY);
    if (doc?.sections?.length) {
      return {
        hero: {
          ...FALLBACK.hero,
          ...doc.hero,
          image: doc.hero?.image ? urlForImage(doc.hero.image).width(1800).url() : FALLBACK.hero.image,
        },
        sections: doc.sections.map(resolveSection),
      };
    }
  } catch {
    // fall through
  }
  return FALLBACK;
}
