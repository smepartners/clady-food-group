import type { Metadata } from "next";
import Link from "next/link";
import type { ComponentType } from "react";
import type { IconWeight } from "@phosphor-icons/react";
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
  Cylinder,
  Basket,
  Tray,
  Sparkle,
  Cookie,
  ChatCircleText,
  ArrowRight,
  Heart,
  FlowerLotus,
  Snowflake,
  Leaf,
  SealCheck,
} from "@phosphor-icons/react/dist/ssr";
import { PouchIcon, TubeIcon, SachetIcon } from "@/components/pack-icons";
import {
  Section,
  Container,
  CTAButton,
  ImageFrame,
  TextureOverlay,
  StatTile,
  IconFeature,
  AccentRule,
} from "@/components/ui";
import { Reveal, RevealStagger } from "@/components/reveal";
import { WhiteLabelCoffeeHero } from "@/components/white-label-coffee-hero";
import { IntroRoastingBeansMedia } from "@/components/white-label-coffee-intro-media";
import { getWhiteLabelCoffeePageContent } from "@/lib/white-label-coffee-page-data";
import type { WhiteLabelCoffeeSection } from "@/lib/white-label-coffee-page-data";
import { getScaleStats } from "@/lib/private-label-page-data";

export const metadata: Metadata = {
  title: "White Label Coffee",
  description:
    "Own-label and white label coffee, roasted, blended and packed to your specification by Clady Group.",
};

const SECTOR_ICONS: Record<string, typeof Storefront> = { Storefront, Coffee, ForkKnife, Rocket, Gift };
const STAT_ICONS: Record<string, typeof CalendarBlank> = { CalendarBlank, Buildings, Package };

// Generic Phosphor stand-ins for each pack format (Zoe, Nov 2026: "we can do
// a graphic for each pack type to add a visual aspect here"). These are
// icon-set icons, not bespoke pack-shape illustrations - swap for real
// product/pack photography or custom icons if the client wants a more
// literal look per format.
type PackFormatIcon = ComponentType<{ size?: number | string; weight?: IconWeight; className?: string }>;

const FORMAT_ICONS: Record<string, PackFormatIcon> = {
  // Bespoke in-house glyphs (pack-icons.tsx) for the three shapes Phosphor
  // has no literal match for; Phosphor's own Cylinder/Package already
  // read correctly as a can/box, and the two size-tier entries (consumer/
  // catering) are a scale distinction rather than a pack shape, so those
  // keep generic icons rather than forcing a literal "graphic" that
  // wouldn't mean anything.
  Pouches: PouchIcon,
  "Cans & tins": Cylinder,
  Tubes: TubeIcon,
  "Boxes & cartons": Package,
  "Single-portion sticks & sachets": SachetIcon,
  "Consumer sizes": Basket,
  "Catering sizes": Tray,
};

// Icon per on-trend flavour tag on the innovation band's first card (Zoe,
// Nov 2026 flagged the innovation section as needing "some photography" -
// no real photography exists for flavour/ingredient concepts like these,
// so this gives each trend its own icon as a lighter-weight stand-in
// rather than leaving the card as a flat wall of text).
const TREND_ICONS: [RegExp, typeof Sparkle][] = [
  [/seasonal|limited/i, Sparkle],
  [/dessert/i, Cookie],
  [/better-for-you/i, Heart],
  [/functional|wellness/i, FlowerLotus],
  [/iced|cold serve/i, Snowflake],
  [/matcha/i, Leaf],
];
function trendIcon(tag: string) {
  return TREND_ICONS.find(([pattern]) => pattern.test(tag))?.[1] ?? Sparkle;
}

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
                <IntroRoastingBeansMedia aspect="aspect-[4/3]" />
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
      case "offerBlock": {
        const bullets = section.bullets ?? [];
        // Split into two even columns of up to 3 (Zoe, Nov 2026: "try 2
        // column section with 3 items each side using a coffee bean as the
        // visual icon for each") rather than interleaving row-by-row.
        const half = Math.ceil(bullets.length / 2);
        const columns = [bullets.slice(0, half), bullets.slice(half)];
        return (
          // What we can offer - photo + bullet list, mirrors the intro's
          // two-column layout with the image on the opposite side.
          //
          // Nov 2026 (Zoe): "the way this is formatted does not make it
          // clear that it's a list" - the bare paragraphs are now a proper
          // two-column list, each item marked with a coffee bean icon
          // rather than relying on layout alone to read as a list.
          <Section key={section._key}>
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal className="order-2 lg:order-1">
                <ImageFrame
                  seed="clady-white-label-coffee-offer"
                  alt="Coffee bean and grind variety at Clady Group"
                  src={section.image}
                  aspect="aspect-[4/3]"
                />
              </Reveal>
              <Reveal delay={0.1} className="order-1 lg:order-2">
                <h2 className="text-2xl font-semibold text-green-700 sm:text-3xl">{section.heading}</h2>
                <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                  {columns.map((col, colIndex) => (
                    <ul key={colIndex} className="space-y-4">
                      {col.map((b, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CoffeeBean size={18} weight="bold" className="mt-0.5 shrink-0 text-gold-700" />
                          <span className="text-sm text-ink-soft">{b}</span>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </Reveal>
            </div>
          </Section>
        );
      }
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
      case "innovationBlock": {
        const cards = section.cards ?? [];
        const process = section.process ?? [];
        return (
          // Innovation & blend development - folded into this page rather
          // than built as its own (no independent search volume for
          // "blend development" style terms - see the keyword research).
          //
          // Nov 2026 (Zoe, round 2): "green v cream isn't balanced enough -
          // multiple sections with cream backgrounds leave too much empty
          // space around the content". From How it works to the closing
          // CTA, four sections in a row (this one, scale stats, formats,
          // cross-sell) were all on the page's plain cream background, with
          // only two full-bleed dark bands on the whole page (How it works
          // and the closing CTA). Rebuilt as its own full-bleed dark,
          // gold-textured band - the same treatment as How it works - to
          // break that run up, rather than just re-tinting it.
          //
          // Also picked up the client's own "White label copy" brief,
          // which turned out to have a third "Our development process"
          // subsection here (Brief, Development, Tasting and refinement,
          // Specification sign-off, Launch and consistency) that hadn't
          // made it onto the page at all - added below the two cards, in
          // the same vertical numbered-step style as How it works.
          //
          // The two cards keep their Nov 2026 icon treatment (trend chips
          // on the first, a leading icon on the second) - still a
          // lighter-weight stand-in for real flavour/ingredient photography
          // rather than a replacement for it, now restyled for the dark
          // background.
          <Section key={section._key} className="relative overflow-hidden bg-green-900">
            <TextureOverlay texture="/texture-leather-gold.jpg" watermark="/logo-icon-watermark-gold.png" />
            <Reveal className="relative">
              <h2 className="text-center text-2xl font-semibold text-cream-100 sm:text-3xl">
                {section.heading}
              </h2>
            </Reveal>
            <RevealStagger className="relative mt-10 grid gap-6 sm:grid-cols-2">
              {cards.map((c) => (
                <div key={c.title} className="rounded-xl border border-cream-100/15 bg-cream-100/5 p-6">
                  {!c.tags?.length ? (
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-gold-500/15 text-gold-500 ring-1 ring-inset ring-gold-500/30">
                      <SealCheck size={20} weight="bold" />
                    </div>
                  ) : null}
                  <h3 className="font-semibold text-cream-100">{c.title}</h3>
                  {c.tags?.length ? (
                    <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {c.tags.map((tag) => {
                        const TagIcon = trendIcon(tag);
                        return (
                          <li key={tag} className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-500/15 text-gold-500 ring-1 ring-inset ring-gold-500/30">
                              <TagIcon size={16} weight="bold" />
                            </span>
                            <span className="text-sm text-cream-100/80">{tag}</span>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm leading-relaxed text-cream-100/75">{c.body}</p>
                  )}
                </div>
              ))}
            </RevealStagger>
            {process.length ? (
              <div className="relative mt-14">
                <h3 className="text-lg font-semibold text-cream-100">Our development process</h3>
                <RevealStagger className="mt-6 divide-y divide-cream-100/10 border-t border-cream-100/10">
                  {process.map((s, i) => (
                    <div
                      key={s.title}
                      className="group flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:gap-10"
                    >
                      <div className="flex items-center gap-4 sm:w-64 sm:shrink-0">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-500/15 text-sm font-semibold text-gold-500 ring-1 ring-inset ring-gold-500/30 transition duration-300 group-hover:scale-105">
                          {i + 1}
                        </span>
                        <h4 className="font-semibold text-cream-100">{s.title}</h4>
                      </div>
                      <p className="max-w-xl text-sm text-cream-100/70">{s.body}</p>
                    </div>
                  ))}
                </RevealStagger>
              </div>
            ) : null}
          </Section>
        );
      }
      case "formatsBlock": {
        const formats = section.formats ?? [];
        return (
          // Formats we pack into - also folded in (no independent search
          // volume of its own either).
          //
          // Nov 2026 (Zoe, round 1): "these lozenges don't work, they feel
          // like they should be clickable/buttons" - replaced the Pill row
          // with static tiles.
          //
          // Nov 2026 (Zoe, round 2): "icons are so small you can't really
          // see them - could these be bigger and used in a left to right
          // carousel with headings under each?" Rebuilt as a horizontally
          // scrollable row with bigger icons and real supporting copy.
          //
          // Dec 2026 (George): "why are we doing horizontal scroll, can it
          // be a carousel or a larger grid?" - the scroll row had no visible
          // controls, so on desktop it just looked like static tiles with
          // extra ones hidden off-screen rather than reading as deliberately
          // swipeable. Rebuilt again as a wrapping grid (George's preferred
          // option over adding carousel arrows/dots) - all 7 formats visible
          // at once, nothing hidden, icon badges sized up again (64px to
          // 72px, icon itself 28px to 32px) now that there's no fixed-width
          // card constraining them.
          <Section key={section._key}>
            <Reveal>
              <h2 className="text-center text-2xl font-semibold text-green-700 sm:text-3xl">
                {section.heading}
              </h2>
              {section.intro ? (
                <p className="mx-auto mt-4 max-w-2xl text-center text-ink-soft">{section.intro}</p>
              ) : null}
            </Reveal>
            {/* Dec 2026 (George): "the boxes are all different sizes and
                heights - fix it" - the grid item RevealStagger wraps each
                card in (a bare motion.div) already stretches to the row's
                height by default, but the visible card inside it is a
                plain block div, which only ever takes its own content
                height regardless of its parent's - so cards with longer
                wrapped text (e.g. "Boxes & cartons") grew taller while
                shorter cards' visible boxes stayed short, leaving ragged
                bottom edges within the same row. `h-full` on each card
                (and the enquire tile) makes the visible box actually fill
                the stretched grid cell instead of just sitting inside it. */}
            <RevealStagger
              className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4"
            >
              {[
                ...formats.map((f) => {
                  const FormatIcon = FORMAT_ICONS[f.name] ?? Package;
                  return (
                    <div
                      key={f.name}
                      className="flex h-full flex-col items-center gap-3 rounded-xl border border-cream-200 bg-cream-100 px-6 py-8 text-center"
                    >
                      <div className="flex h-18 w-18 items-center justify-center rounded-full bg-green-700/10 text-green-700">
                        <FormatIcon size={32} weight="bold" />
                      </div>
                      <h3 className="font-semibold text-ink">{f.name}</h3>
                      <p className="text-xs text-ink-soft">
                        <span className="font-medium text-olive-600">Ideal for </span>
                        {f.idealFor}
                      </p>
                      <p className="text-xs text-ink-soft">
                        <span className="font-medium text-olive-600">Typical uses </span>
                        {f.typicalUses}
                      </p>
                    </div>
                  );
                }),
                // Dec 2026 (George): "seeing as we have an odd number of
                // boxes for that section, maybe we make a final one which
                // is an enquire box?" - 7 formats left the grid's last row
                // short on lg screens (3 of 4 filled); rather than pad the
                // layout, the 8th tile is a real enquire CTA, carrying the
                // "not sure which format's right" copy that used to sit in
                // a separate line below the grid (dropped from here now
                // that it lives in the tile). Same card shape/size as the
                // other seven so the grid stays even, but filled solid
                // green rather than cream so it still reads as the odd
                // one out - a CTA, not an eighth format.
                //
                // This and the formats above MUST be combined into one
                // flat array (rather than two sibling `{...}` expressions)
                // because RevealStagger wraps each of its *top-level*
                // children in its own motion.div for the stagger animation
                // - passed as two separate expressions, React nests them
                // into [[7 formats], link], so RevealStagger wrapped "all
                // 7 formats" as a single grid cell (stacked on top of each
                // other) and the enquire tile as a second, instead of 8
                // separate grid items. Caught from George's screenshot of
                // the live page showing exactly that stacked-then-sideways
                // layout.
                <Link
                  key="enquire"
                  href="/contact"
                  className="group flex h-full flex-col items-center justify-center gap-3 rounded-xl bg-green-700 px-6 py-8 text-center text-cream-100 shadow-lg shadow-green-700/20 transition duration-300 hover:-translate-y-0.5 hover:bg-green-900"
                >
                  <div className="flex h-18 w-18 items-center justify-center rounded-full bg-cream-100/15 text-cream-100">
                    <ChatCircleText size={32} weight="bold" />
                  </div>
                  <h3 className="font-semibold text-cream-100">Not sure which format&rsquo;s right?</h3>
                  <p className="text-xs text-cream-100/75">{section.note}</p>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-cream-100">
                    Get in touch
                    <ArrowRight size={14} weight="bold" className="transition duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>,
              ]}
            </RevealStagger>
          </Section>
        );
      }
      case "crossSellBlock":
        return (
          // Cross-sell to powdered drinks - a different product line, so
          // linked out to rather than written in full here.
          //
          // Dec 2026 (George): "even out" the green v cream balance
          // properly - this used to be a bordered cream card sitting on
          // the plain page background, directly after Formats (also
          // cream) - the second run of back-to-back cream sections Zoe
          // flagged, right before the closing CTA. The closing CTA below
          // is already a full-bleed green-700 band, so rather than a
          // separate cream card here, this is now the same colour with no
          // bottom padding of its own - the two read as one continuous
          // dark finale (cross-sell line, then the main CTA) instead of
          // cream, cream, dark.
          <section key={section._key} className="relative bg-green-700 pt-10 text-center sm:pt-14">
            <Container>
              <Reveal>
                <h3 className="text-lg font-semibold text-cream-100">{section.heading}</h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-cream-100/80">{section.body}</p>
                <div className="mt-6 flex justify-center">
                  <CTAButton href={section.href ?? "/contact"} tone="inverted">
                    {section.linkLabel}
                  </CTAButton>
                </div>
              </Reveal>
            </Container>
          </section>
        );
      case "closingCtaBlock":
        return (
          // Closing CTA - same textured green band as the homepage's
          // closing "Built for better partnerships" section and Private
          // Label's "A flexible approach".
          <section key={section._key} className="relative overflow-hidden bg-green-700 py-14 text-center sm:py-20">
            <TextureOverlay />
            <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-gold-500/15 blur-3xl" />
            <div className="absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-olive-400/15 blur-3xl" />
            <Reveal className="relative">
              <Container>
                <h2 className="mx-auto max-w-2xl text-2xl font-semibold text-cream-100 sm:text-3xl">
                  {section.heading}
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-cream-100/80">{section.body}</p>
                <div className="mt-8 flex justify-center">
                  <CTAButton href="/contact" tone="inverted">
                    {section.ctaLabel}
                  </CTAButton>
                </div>
              </Container>
            </Reveal>
          </section>
        );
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
