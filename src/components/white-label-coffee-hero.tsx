import { PageHero } from "@/components/page-hero";

/** Private Label Coffee's opening hero - same full-bleed photography
 * pattern as every other secondary page (see page-hero.tsx). subtext/
 * image/CTA label are driven by Sanity's whiteLabelCoffeePage.hero (see
 * page.tsx), same convention as PrivateLabelHero. */
export function WhiteLabelCoffeeHero({
  subheading = "Whether you are searching for an experienced roaster to help secure your brand needs, or are just starting out on your own brand coffee journey, our expertise and capabilities can help make it easier for you.",
  image = "/photo-roastery-floor.jpg",
  ctaLabel = "Talk to us about private label coffee",
}: {
  subheading?: string;
  image?: string;
  ctaLabel?: string;
}) {
  return (
    <PageHero
      image={image}
      alt="Coffee roasting at Clady Group's production facility"
      heading={
        <>
          Private label coffee — <em className="italic text-gold-500">your blend,</em> roasted by us.
        </>
      }
      subheading={subheading}
      cta={{ href: "/contact", label: ctaLabel }}
    />
  );
}
