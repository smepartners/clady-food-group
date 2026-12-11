import { sanityFetch } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import { WHITE_LABEL_COFFEE_PAGE_QUERY } from "@/sanity/lib/queries";
import {
  formatsFallback,
  type StepData,
  type FormatsBlockSection,
  type CtaPairBlockSection,
} from "@/lib/white-label-shared";


export type SectorData = { name: string; body: string; icon: string; tone: "gold" | "green" | "olive" };
export type { StepData, InnovationCardData, FormatData } from "@/lib/white-label-shared";

// Rebuilt Nov 2026 alongside the schema change that moved every page
// section (including the group-scale stats band, previously fixed) into
// one reorderable `sections` array - see the comment on
// schemaTypes/whiteLabelCoffeePage.ts.
export type IntroBlockSection = { _key: string; _type: "introBlock"; hidden?: boolean; paragraphs?: string[]; image?: string };
export type SectorsBlockSection = { _key: string; _type: "sectorsBlock"; hidden?: boolean; heading?: string; sectors?: SectorData[] };
export type OfferBlockSection = { _key: string; _type: "offerBlock"; hidden?: boolean; heading?: string; bullets?: string[]; image?: string };
export type HowItWorksBlockSection = { _key: string; _type: "howItWorksBlock"; hidden?: boolean; heading?: string; intro?: string; steps?: StepData[] };
export type ScaleStatsBlockSection = { _key: string; _type: "scaleStatsBlock"; hidden?: boolean; heading?: string; intro?: string };
export type WhiteLabelCoffeeSection =
  | IntroBlockSection
  | SectorsBlockSection
  | OfferBlockSection
  | HowItWorksBlockSection
  | ScaleStatsBlockSection
  | FormatsBlockSection
  | CtaPairBlockSection;

export type WhiteLabelCoffeePageContent = {
  hero: { subtext?: string; image?: string; ctaLabel?: string };
  sections: WhiteLabelCoffeeSection[];
};

// Fallback copy drawn from the client's "White label copy" brief
// (Nov 2026) - carried over verbatim from the wireframe reviewed with
// George, used only if Sanity is unreachable/empty.
const FALLBACK: WhiteLabelCoffeePageContent = {
  hero: {
    subtext:
      "Whether you are searching for an experienced roaster to help secure your brand needs, or are just starting out on your own brand coffee journey, our expertise and capabilities can help make it easier for you.",
    image: "/photo-roastery-floor.jpg",
    ctaLabel: "Talk to us about private label coffee",
  },
  sections: [
    {
      _key: "fallback-intro",
      _type: "introBlock",
      paragraphs: [
        "We source, roast, blend and pack coffee to your specification, so you can put a product on shelf or behind the counter that carries your name and tastes the way you want it to.",
        "Built on more than a decade of roasting for our own brands such as Slumberjack, and across hundreds of partner brands, our coffee team handles every stage — from green bean selection to the finished, sealed pack.",
        "You can choose a proven blend from our existing range for a fast, cost-effective launch, or work with us to build something entirely your own — origin, roast level, grind and taste profile all set to your brief.",
      ],
      image: "/photo-produce-coffee.jpg",
    },
    {
      _key: "fallback-offer",
      _type: "offerBlock",
      heading: "What we can offer",
      bullets: [
        "Whole bean, ground and instant coffee",
        "Roasted fresh to order, packed to suit your channel",
        "Single origins, signature blends, decaf, flavoured",
        "Fairtrade & Rainforest Alliance certified options",
        "Roast profiles light to dark",
        "Grinds for espresso, filter, cafetiere and more",
      ],
    },
    {
      _key: "fallback-how-it-works",
      _type: "howItWorksBlock",
      heading: "How it works",
      intro: "From first conversation to pallets on your dock — five steps, start to finish.",
      steps: [
        { title: "Your brief", body: "Customers, channels, volumes, taste, price, packaging" },
        { title: "Blend development", body: "Sample roasts built to match your brief" },
        { title: "Sampling", body: "You taste and feed back; we refine" },
        { title: "Commercials", body: "Volumes, formats, pricing, lead times" },
        { title: "Production & delivery", body: "Roasted, packed, dispatched on time, in full" },
      ],
    },
    {
      _key: "fallback-sectors",
      _type: "sectorsBlock",
      heading: "If your customers drink coffee, we can make it for you",
      sectors: [
        { name: "Retailers & grocers", body: "Own-label range across price tiers", icon: "Storefront", tone: "gold" },
        { name: "Cafés & hospitality", body: "A signature house blend", icon: "Coffee", tone: "green" },
        { name: "Food service & caterers", body: "Consistent bulk supply", icon: "ForkKnife", tone: "olive" },
        { name: "Start-ups & challengers", body: "Launching a first coffee product", icon: "Rocket", tone: "gold" },
        { name: "Gift & subscription brands", body: "A quality product without your own roaster", icon: "Gift", tone: "green" },
      ],
    },
    {
      _key: "fallback-scale-stats",
      _type: "scaleStatsBlock",
      heading: "Backed by group scale",
      intro: "Part of the wider Clady Food Group, with the manufacturing footprint and track record to back a coffee launch of any size.",
    },
    formatsFallback("fallback-formats"),
    {
      _key: "fallback-cta-pair",
      _type: "ctaPairBlock",
      cards: [
        {
          heading: "Talk to us about private label coffee",
          body: "Your brief, our roastery — a proven blend fast, or something entirely your own.",
          ctaLabel: "Get in touch",
          href: "/contact",
          featured: true,
        },
        {
          heading: "We also make private label powdered drinks",
          body: "Hot chocolate, instant coffee mixes, toppings and functional blends, through Dutch Maid, Innainstant and Evolving State.",
          ctaLabel: "See powdered drinks",
          href: "/private-label/powdered-drinks",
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

function resolveSection(raw: RawSection): WhiteLabelCoffeeSection {
  if (raw._type === "introBlock") {
    const image = raw.image;
    return { ...(raw as unknown as IntroBlockSection), image: image ? urlForImage(image).width(1200).url() : undefined };
  }
  if (raw._type === "offerBlock") {
    const image = raw.image;
    return { ...(raw as unknown as OfferBlockSection), image: image ? urlForImage(image).width(1200).url() : undefined };
  }
  return raw as unknown as WhiteLabelCoffeeSection;
}

export async function getWhiteLabelCoffeePageContent(): Promise<WhiteLabelCoffeePageContent> {
  try {
    const doc = await sanityFetch<SanityDoc | null>(WHITE_LABEL_COFFEE_PAGE_QUERY);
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
