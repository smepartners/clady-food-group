import { PageHero } from "@/components/page-hero";

/** Private Label Powdered Drinks' opening hero - same full-bleed photography
 * pattern as every other secondary page (see page-hero.tsx). subtext/
 * image/CTA label are driven by Sanity's whiteLabelPowderedDrinksPage.hero
 * (see page.tsx), same convention as WhiteLabelCoffeeHero. */
export function WhiteLabelPowderedDrinksHero({
  subheading = "We blend and pack powdered beverages for brands, retailers and operators who want quality soluble drinks under their own name.",
  image = "/photo-produce-powdered.jpg",
  ctaLabel = "Talk to us about powdered drinks",
}: {
  subheading?: string;
  image?: string;
  ctaLabel?: string;
}) {
  return (
    <PageHero
      image={image}
      alt="Powdered drinks production at Clady Group's production facility"
      heading={
        <>
          Private label powdered drinks — <em className="italic text-gold-500">made to your recipe.</em>
        </>
      }
      subheading={subheading}
      cta={{ href: "/contact", label: ctaLabel }}
    />
  );
}
