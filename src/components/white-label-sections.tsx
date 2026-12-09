import Link from "next/link";
import type { ComponentType } from "react";
import type { IconWeight } from "@phosphor-icons/react";
import {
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
import { Section, Container, CTAButton, TextureOverlay } from "@/components/ui";
import { Reveal, RevealStagger } from "@/components/reveal";
import type {
  CtaPairBlockSection,
  FormatsBlockSection,
  InnovationBlockSection,
} from "@/lib/white-label-shared";

// Sections used by both the White Label Coffee and White Label Powdered
// Drinks pages, so a fix to one (spacing, text size, etc.) lands on both.

type IconComponent = ComponentType<{ size?: number | string; weight?: IconWeight; className?: string }>;

// "What we can offer" / "What we blend". Dec 2026 (Zoe): "Do we need the
// image? If space between this and above section was reduced could it roll
// on underneath?" - no photo, no top padding, so it reads as a continuation
// of the intro above it. Split into two even columns, as before.
export function OfferListSection({
  heading,
  bullets,
  Icon,
}: {
  heading?: string;
  bullets: string[];
  Icon: IconComponent;
}) {
  const half = Math.ceil(bullets.length / 2);
  const columns = [bullets.slice(0, half), bullets.slice(half)];
  return (
    <Section pad="pt-0 pb-14 sm:pb-20">
      <Reveal>
        <h2 className="text-2xl font-semibold text-green-700 sm:text-3xl">{heading}</h2>
        <div className="mt-6 grid grid-cols-1 gap-x-12 gap-y-4 sm:grid-cols-2">
          {columns.map((col, colIndex) => (
            <ul key={colIndex} className="space-y-4">
              {col.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Icon size={18} weight="bold" className="mt-0.5 shrink-0 text-gold-700" />
                  <span className="text-ink-soft">{b}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

const FORMAT_ICONS: Record<string, IconComponent> = {
  Pouches: PouchIcon,
  "Cans & tins": Cylinder,
  Tubes: TubeIcon,
  "Boxes & cartons": Package,
  "Single-portion sticks & sachets": SachetIcon,
  "Consumer sizes": Basket,
  "Catering sizes": Tray,
};

export function FormatsGridSection({ section }: { section: FormatsBlockSection }) {
  const formats = section.formats ?? [];
  return (
    // Dec 2026 (Zoe): needs a different background from the section above it.
    // Pale green wash (the same one the contact page cards use) so it reads
    // as its own band against both plain cream and tinted cream sections.
    <Section className="bg-green-700/10">
      <Reveal>
        <h2 className="text-center text-2xl font-semibold text-green-700 sm:text-3xl">{section.heading}</h2>
        {section.intro ? (
          <p className="mx-auto mt-4 max-w-2xl text-center text-ink-soft">{section.intro}</p>
        ) : null}
      </Reveal>
      {/* Items must be ONE flat array: RevealStagger wraps each top-level
          child, so two sibling {...} expressions would nest (see reveal.tsx).
          Cards need h-full to fill their stretched grid cell. Dec 2026
          (Zoe): card sub text raised from text-xs to body size. The last
          tile is an enquire CTA so the 7 formats make an even 8. */}
      <RevealStagger className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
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
                <p className="text-ink-soft">
                  <span className="font-medium text-olive-600">Ideal for </span>
                  {f.idealFor}
                </p>
                <p className="text-ink-soft">
                  <span className="font-medium text-olive-600">Typical uses </span>
                  {f.typicalUses}
                </p>
              </div>
            );
          }),
          <Link
            key="enquire"
            href="/contact"
            className="group flex h-full flex-col items-center justify-center gap-3 rounded-xl bg-green-700 px-6 py-8 text-center text-cream-100 shadow-lg shadow-green-700/20 transition duration-300 hover:-translate-y-0.5 hover:bg-green-900"
          >
            <div className="flex h-18 w-18 items-center justify-center rounded-full bg-cream-100/15 text-cream-100">
              <ChatCircleText size={32} weight="bold" />
            </div>
            <h3 className="font-semibold text-cream-100">Not sure which format is right?</h3>
            <p className="text-cream-100/75">{section.note}</p>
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

// Innovation & blend development: two cards (on-trend flavours, matching an
// existing profile) plus "Our development process". Dec 2026 (Zoe): belongs
// on the powdered drinks page, not coffee.
export function InnovationBandSection({ section }: { section: InnovationBlockSection }) {
  const cards = section.cards ?? [];
  const process = section.process ?? [];
  return (
    <Section className="relative overflow-hidden bg-green-900">
      <TextureOverlay texture="/texture-leather-gold.jpg" watermark="/logo-icon-watermark-gold.png" />
      <Reveal className="relative">
        <h2 className="text-center text-2xl font-semibold text-cream-100 sm:text-3xl">{section.heading}</h2>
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
              <div key={s.title} className="group flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:gap-10">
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

// Closing pair of CTA cards, side by side (Dec 2026, Zoe: "combine this
// with the below section so that there are 2 CTA blocks side by side, like
// those on the contact us page"). Kept inside one full-bleed green band so
// the page still ends dark rather than adding two more cream sections.
export function CtaPairSection({ section }: { section: CtaPairBlockSection }) {
  const cards = section.cards ?? [];
  // Dec 2026 (Zoe): the main enquiry CTA takes 2/3 of the row and the
  // cross-sell 1/3. Done with grid columns rather than col-span because
  // RevealStagger wraps each card in its own grid item.
  const featuredIndex = cards.findIndex((c) => c.featured);
  const columns =
    cards.length === 2 && featuredIndex === 0
      ? "sm:grid-cols-[2fr_1fr]"
      : cards.length === 2 && featuredIndex === 1
        ? "sm:grid-cols-[1fr_2fr]"
        : "sm:grid-cols-2";
  return (
    <section className="relative overflow-hidden bg-green-700 py-14 sm:py-20">
      <TextureOverlay />
      <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-gold-500/15 blur-3xl" />
      <div className="absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-olive-400/15 blur-3xl" />
      <Container>
        <RevealStagger className={`relative grid gap-5 ${columns}`}>
          {cards.map((c, i) => (
            <div
              key={i}
              className="flex h-full flex-col items-center justify-between gap-6 rounded-xl bg-cream-100/10 p-8 text-center ring-1 ring-inset ring-cream-100/15"
            >
              <div>
                <h2
                  className={`font-semibold text-cream-100 ${c.featured ? "text-2xl sm:text-3xl" : "text-xl"}`}
                >
                  {c.heading}
                </h2>
                <p className="mt-3 text-cream-100/80">{c.body}</p>
              </div>
              <CTAButton href={c.href ?? "/contact"} tone="inverted">
                {c.ctaLabel}
              </CTAButton>
            </div>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}

// Powdered drinks "How we partner" (missing from the page until Zoe's
// Dec 2026 round 3). Dec 2026 (Zoe): the first version had a larger first
// paragraph and a side-by-side title/text layout used nowhere else, so
// it's now the same heading-above-body pattern as the other sections, both
// paragraphs at body size.
export function HowWePartnerSection({ heading, paragraphs }: { heading?: string; paragraphs?: string[] }) {
  return (
    <Section>
      <Reveal>
        <h2 className="text-2xl font-semibold text-green-700 sm:text-3xl">{heading}</h2>
        <div className="mt-6 grid gap-6 text-ink-soft lg:grid-cols-2 lg:gap-12">
          {paragraphs?.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
