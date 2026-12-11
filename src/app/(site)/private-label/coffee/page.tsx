import type { Metadata } from "next";
import {
  Storefront,
  Coffee,
  CoffeeBean,
  ForkKnife,
  Rocket,
  Gift,
  CalendarBlank,
  Buildings,
  Package,
} from "@phosphor-icons/react/dist/ssr";
import {
  Section,
  TextureOverlay,
  StatTile,
  AccentRule,
} from "@/components/ui";
import { Reveal, RevealStagger } from "@/components/reveal";
import { WhiteLabelCoffeeHero } from "@/components/white-label-coffee-hero";
import { IntroClipMedia } from "@/components/white-label-coffee-intro-media";
import { FormatsGridSection, CtaPairSection, OfferListSection } from "@/components/white-label-sections";
import { getWhiteLabelCoffeePageContent } from "@/lib/white-label-coffee-page-data";
import type { WhiteLabelCoffeeSection } from "@/lib/white-label-coffee-page-data";
import { getScaleStats } from "@/lib/private-label-page-data";

export const metadata: Metadata = {
  title: "Private Label Coffee",
  description:
    "Own-label and private label coffee, roasted, blended and packed to your specification by Clady Group.",
};

const SECTOR_ICONS: Record<string, typeof Storefront> = { Storefront, Coffee, ForkKnife, Rocket, Gift };
const STAT_ICONS: Record<string, typeof CalendarBlank> = { CalendarBlank, Buildings, Package };

const FALLBACK_SCALE_STATS = [
  { value: "12+", label: "Years established, since 2014", icon: "CalendarBlank" },
  { value: "2", label: "Manufacturing sites across the UK", icon: "Buildings" },
  { value: "100s", label: "Specialist and private label brands produced", icon: "Package" },
];

// Rebuilt Nov 2026 (George: "make it so we can reorder sections from
// pages") - every section below the hero, including the group scale
// stats band (previously fixed, pulls from the shared stat documents),
// is now driven by content.sections (an ordered array from Sanity - see
// white-label-coffee-page-data.ts), rendered by renderSection() below.
export default async function WhiteLabelCoffeePage() {
  const [content, liveStats] = await Promise.all([
    getWhiteLabelCoffeePageContent(),
    getScaleStats(),
  ]);
  const SCALE_STATS = liveStats.length ? liveStats : FALLBACK_SCALE_STATS;

  function renderSection(section: WhiteLabelCoffeeSection) {
    if (section.hidden) return null;
    switch (section._type) {
      case "introBlock":
        return (
          // Intro - matches the two-column text/photo layout used for
          // "More than a logo" on Private Label (page.tsx), reused here for
          // the opening capability statement.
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
                {/* Nov 2026 (Zoe): "shall we change the image to a hopper
                    of moving coffee beans to add some movement to the
                    page?" - swapped the static photo for
                    clip-roasting-beans.mp4/.webm, real client-supplied
                    roasting-beans footage already sitting unused in
                    public/ (cut for an earlier hero concept that's no
                    longer in the codebase - see IntroRoastingBeansMedia's
                    own comment). section.image/ImageFrame is no longer
                    used here, kept on the type for Studio compatibility
                    in case an editor still wants a static photo instead. */}
                <IntroClipMedia name="white-label-coffee" alt="Coffee roasting in the drum at Clady Group" aspect="aspect-[4/3]" />
              </Reveal>
            </div>
          </Section>
        );
      case "sectorsBlock": {
        const sectors = section.sectors ?? [];
        return (
          // Who we supply - five sectors. Rebuilt Nov 2026 per Zoe's
          // feedback: "can the graphics be made larger and then titles and
          // text underneath centralised to them" plus "the background
          // colour on this is too similar to the one above so doesn't
          // provide distinction - maybe a darker colour and/or the
          // monogram" - given its own dark, gold-textured treatment
          // (deep green, gold leather texture + monogram watermark), with
          // each sector's icon enlarged into its own cream disc and its
          // title/body centred beneath it.
          //
          // Dec 2026 (George): "even out" the green v cream balance
          // properly - this used to be a cream Section with the dark
          // treatment confined to a rounded floating card inside it, so
          // its own outer margins stayed cream, leaving Intro, this and
          // What we can offer as three cream sections in a row before the
          // first full-bleed dark band (How it works). Rebuilt as a true
          // full-bleed dark Section instead (same pattern as How it works/
          // Innovation below) so the page now alternates cream/dark almost
          // every section rather than running several cream sections
          // together.
          <Section key={section._key} className="relative overflow-hidden bg-green-900">
            <TextureOverlay texture="/texture-leather-gold.jpg" watermark="/logo-icon-watermark-gold.png" blend="mix-blend-soft-light" opacity="opacity-60" />
            <Reveal className="relative">
              <h2 className="text-center text-2xl font-semibold text-cream-100 sm:text-3xl">
                {section.heading}
              </h2>
            </Reveal>
            <RevealStagger className="relative mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
              {sectors.map((s) => {
                const SectorIcon = SECTOR_ICONS[s.icon] ?? Coffee;
                return (
                  <div key={s.name} className="group flex flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cream-100 text-green-700 shadow-lg transition duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
                      <SectorIcon size={28} weight="bold" />
                    </div>
                    <h3 className="mt-4 font-semibold text-cream-100">{s.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream-100/70">{s.body}</p>
                  </div>
                );
              })}
            </RevealStagger>
          </Section>
        );
      }
      case "offerBlock":
        return (
          // What we can offer - Dec 2026 (Zoe): photo removed and spacing
          // tightened so it rolls on underneath the intro above it.
          <OfferListSection
            key={section._key}
            heading={section.heading}
            bullets={section.bullets ?? []}
            Icon={CoffeeBean}
          />
        );
      case "howItWorksBlock": {
        const steps = section.steps ?? [];
        return (
          // How it works - dark, textured band matching CSR's "Our impact"
          // treatment (gold leather texture + gold watermark on bg-green-900).
          //
          // Nov 2026 (George, 25th): "the horizontal numbered section needs
          // to take on the vertical list style from the homepage" - was a
          // 5-column grid of equal-width cards; rebuilt as the same
          // divide-y stacked row layout as the homepage's "What drives us"
          // band (values-section.tsx's ValuesDarkBand), a fixed-width
          // label column (badge + title) on the left and the body copy on
          // the right. Keeps the plain-digit ring badge rather than
          // switching to an icon - unlike that values list, these are
          // genuinely sequential steps, so the numbering stays.
          <Section key={section._key} className="relative overflow-hidden bg-green-900">
            <TextureOverlay texture="/texture-leather-gold.jpg" watermark="/logo-icon-watermark-gold.png" />
            <Reveal className="relative max-w-xl">
              <h2 className="text-2xl font-semibold text-cream-100 sm:text-3xl">{section.heading}</h2>
              <p className="mt-4 text-cream-100/75">{section.intro}</p>
            </Reveal>
            <RevealStagger className="relative mt-12 divide-y divide-cream-100/10 border-t border-cream-100/10">
              {steps.map((s, i) => (
                <div
                  key={s.title}
                  className="group flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:gap-10 sm:py-10"
                >
                  <div className="flex items-center gap-4 sm:w-64 sm:shrink-0">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold-500/15 text-sm font-semibold text-gold-500 ring-1 ring-inset ring-gold-500/30 transition duration-300 group-hover:scale-105">
                      {i + 1}
                    </span>
                    <h3 className="text-xl font-semibold text-cream-100 sm:text-2xl">{s.title}</h3>
                  </div>
                  <p className="max-w-xl text-cream-100/70 sm:text-lg">{s.body}</p>
                </div>
              ))}
            </RevealStagger>
          </Section>
        );
      }
      case "scaleStatsBlock":
        return (
          // Group scale, reusing the same shared stat documents as Home/
          // About/Private Label (see stat.ts) rather than new page-specific
          // numbers.
          //
          // Nov 2026 (Zoe): "this feels a bit lost as it currently sits/is
          // implemented" - previously a bare row of stats with just a thin
          // top border. Given its own heading, a short supporting line and
          // a tinted, bordered panel so it reads as a deliberate section
          // rather than a leftover strip between how-it-works and
          // innovation.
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
      case "formatsBlock":
        return <FormatsGridSection key={section._key} section={section} />;
      case "ctaPairBlock":
        // Dec 2026 (Zoe): the cross-sell and closing CTA are now two cards
        // side by side. Innovation & blend development moved to the
        // powdered drinks page ("this is for powdered drinks not coffee").
        return <CtaPairSection key={section._key} section={section} />;
      default:
        return null;
    }
  }

  return (
    <>
      <WhiteLabelCoffeeHero
        subheading={content.hero.subtext}
        image={content.hero.image}
        ctaLabel={content.hero.ctaLabel}
      />
      {content.sections.map(renderSection)}
    </>
  );
}
