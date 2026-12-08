import type { Metadata } from "next";
import {
  Storefront,
  Coffee,
  ForkKnife,
  Package,
  Warehouse,
  Gift,
  CalendarBlank,
  Buildings,
  Drop,
} from "@phosphor-icons/react/dist/ssr";
import {
  Section,
  ImageFrame,
  TextureOverlay,
  StatTile,
  AccentRule,
} from "@/components/ui";
import { Reveal, RevealStagger } from "@/components/reveal";
import {
  FormatsGridSection,
  InnovationBandSection,
  CtaPairSection,
  OfferListSection,
  HowWePartnerSection,
} from "@/components/white-label-sections";
import { WhiteLabelPowderedDrinksHero } from "@/components/white-label-powdered-drinks-hero";
import { getWhiteLabelPowderedDrinksPageContent } from "@/lib/white-label-powdered-drinks-page-data";
import type { WhiteLabelPowderedDrinksSection } from "@/lib/white-label-powdered-drinks-page-data";
import { getScaleStats } from "@/lib/private-label-page-data";

export const metadata: Metadata = {
  title: "White Label Powdered Drinks",
  description:
    "Own-label hot chocolate, instant coffee mixes and functional drinks, blended and packed to your specification by Clady Group.",
};

const CHANNEL_ICONS: Record<string, typeof Storefront> = { Storefront, Coffee, ForkKnife, Package, Warehouse, Gift };
const STAT_ICONS: Record<string, typeof CalendarBlank> = { CalendarBlank, Buildings, Package };

const FALLBACK_SCALE_STATS = [
  { value: "12+", label: "Years established, since 2014", icon: "CalendarBlank" },
  { value: "2", label: "Manufacturing sites across the UK", icon: "Buildings" },
  { value: "100s", label: "Specialist and private label brands produced", icon: "Package" },
];

// New (Nov 2026, round 2 of Zoe's White Label Coffee feedback) - George:
// "no search volume for it so it won't be traffic driving but might add
// value/make CFG seem larger/more well established". Mirrors the White
// Label Coffee page's architecture (page.tsx in the sibling folder) -
// one reorderable `sections` array from Sanity, hero full-bleed above it
// - built from the same "White label copy" brief doc, which turned out
// to have a full parallel "White label powdered drinks" section that had
// never made it onto the site (see the chat this was flagged in).
//
// Formats and Innovation & blend development aren't repeated here - the
// brief treats both as covering coffee and powdered drinks together, and
// they're already built on the coffee page for the same no-search-volume
// reason; crossSellBlock below links there instead of duplicating them.
export default async function WhiteLabelPowderedDrinksPage() {
  const [content, liveStats] = await Promise.all([
    getWhiteLabelPowderedDrinksPageContent(),
    getScaleStats(),
  ]);
  const SCALE_STATS = liveStats.length ? liveStats : FALLBACK_SCALE_STATS;

  function renderSection(section: WhiteLabelPowderedDrinksSection) {
    if (section.hidden) return null;
    switch (section._type) {
      case "introBlock":
        return (
          // Intro - same two-column text/photo layout as the coffee page's
          // introBlock. Carries both the brief's main description and its
          // "How we partner" paragraphs - the brief writes "how we
          // partner" as two paragraphs of prose rather than a numbered
          // sequence like coffee's "How it works", so it's folded in here
          // rather than forced into a step list the source doesn't support.
          <Section key={section._key}>
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                {section.paragraphs?.map((p, i) => (
                  <p key={i} className={i === 0 ? "text-lg font-medium leading-relaxed text-ink" : "mt-4 text-ink-soft"}>
                    {p}
                  </p>
                ))}
              </Reveal>
              <Reveal delay={0.1}>
                <ImageFrame
                  seed="clady-white-label-powdered-drinks-intro"
                  alt="Powdered drinks blending at Clady Group"
                  src={section.image}
                  aspect="aspect-[4/3]"
                />
              </Reveal>
            </div>
          </Section>
        );
      case "offerBlock":
        // What we blend - Dec 2026 (Zoe): photo removed and spacing
        // tightened so it rolls on underneath the intro above it.
        return (
          <OfferListSection
            key={section._key}
            heading={section.heading}
            bullets={section.bullets ?? []}
            Icon={Drop}
          />
        );
      case "channelsBlock": {
        const channels = section.channels ?? [];
        return (
          // Who we work with - the brief lists these channels with no
          // per-item description (unlike coffee's sectors, which each
          // carry a line of body copy), so this is a plain name+icon
          // grid rather than forcing invented body text into tiles the
          // source doesn't support. Same dark textured panel treatment as
          // the coffee page's sectorsBlock for visual consistency between
          // the two pages.
          <Section key={section._key} className="relative overflow-hidden bg-green-900">
            <TextureOverlay texture="/texture-leather-gold.jpg" watermark="/logo-icon-watermark-gold.png" blend="mix-blend-soft-light" opacity="opacity-60" />
            <Reveal className="relative">
              <h2 className="text-center text-2xl font-semibold text-cream-100 sm:text-3xl">
                {section.heading}
              </h2>
            </Reveal>
            <RevealStagger className="relative mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {channels.map((c) => {
                const ChannelIcon = CHANNEL_ICONS[c.icon] ?? Package;
                return (
                  <div key={c.name} className="group flex flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cream-100 text-green-700 shadow-lg transition duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
                      <ChannelIcon size={28} weight="bold" />
                    </div>
                    <h3 className="mt-4 font-semibold text-cream-100">{c.name}</h3>
                  </div>
                );
              })}
            </RevealStagger>
          </Section>
        );
      }
      case "howWePartnerBlock":
        return <HowWePartnerSection key={section._key} heading={section.heading} paragraphs={section.paragraphs} />;
      case "formatsBlock":
        return <FormatsGridSection key={section._key} section={section} />;
      case "innovationBlock":
        // Moved here from the coffee page (Dec 2026, Zoe: "this is for
        // powdered drinks not coffee").
        return <InnovationBandSection key={section._key} section={section} />;
      case "scaleStatsBlock":
        return (
          // Group scale - same shared stat documents and tinted-panel
          // treatment as the coffee page's matching section.
          <Section key={section._key} pad="py-12 sm:py-16">
            <div className="rounded-3xl border border-cream-200 bg-cream-200/40 px-6 py-10 sm:px-10 sm:py-12">
              <Reveal className="max-w-xl">
                {section.heading ? (
                  <>
                    <AccentRule />
                    <h2 className="mt-4 text-2xl font-semibold text-green-700 sm:text-3xl">
                      {section.heading}
                    </h2>
                  </>
                ) : null}
                {section.intro ? <p className="mt-3 text-ink-soft">{section.intro}</p> : null}
              </Reveal>
              <RevealStagger className="mt-10 grid gap-8 border-t border-cream-200 pt-8 sm:grid-cols-3">
                {SCALE_STATS.map((s) => {
                  const StatIcon = STAT_ICONS[s.icon ?? ""] ?? Package;
                  return (
                    <StatTile key={s.label} value={s.value} label={s.label} icon={<StatIcon size={20} weight="bold" />} />
                  );
                })}
              </RevealStagger>
            </div>
          </Section>
        );
      case "ctaPairBlock":
        return <CtaPairSection key={section._key} section={section} />;
      default:
        return null;
    }
  }

  return (
    <>
      <WhiteLabelPowderedDrinksHero
        subheading={content.hero.subtext}
        image={content.hero.image}
        ctaLabel={content.hero.ctaLabel}
      />
      {content.sections.map(renderSection)}
    </>
  );
}
