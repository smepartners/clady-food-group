import { defineField, defineType } from "sanity";

// New (Nov 2026, round 2 of Zoe's White Label Coffee feedback) - George
// confirmed this should be split out as its own page ("no search volume
// for it so it won't be traffic driving but might add value/make CFG
// seem larger/more well established"), matching the parallel "White
// label powdered drinks" section that was already written in full in the
// client's own "White label copy" brief doc but never built. Mirrors the
// whiteLabelCoffeePage singleton-per-page pattern (see the comment on
// schemaTypes/index.ts) rather than being built on the generic
// flexiblePage type, since its sections are hand-coded to match the
// brief rather than assembled from the generic block library.
//
// Formats ("the right pack for every channel") and Innovation & blend
// development aren't repeated here - the brief itself treats both as
// covering coffee and powdered drinks together ("We fill coffee and
// powdered drinks into a wide range of formats..."), and they're already
// built on the White Label Coffee page for the same no-search-volume
// reason that page folds them in rather than splitting them out (see
// whiteLabelCoffeePage.ts). crossSellBlock below links back there instead
// of duplicating that content.
export default defineType({
  name: "whiteLabelPowderedDrinksPage",
  title: "White Label Powdered Drinks page",
  type: "document",
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      type: "object",
      fields: [
        defineField({ name: "subtext", title: "Subtext", type: "text", rows: 3 }),
        defineField({ name: "image", title: "Background photo", type: "image", options: { hotspot: true } }),
        defineField({ name: "ctaLabel", title: "CTA button label", type: "string" }),
      ],
    }),
    defineField({
      name: "sections",
      title: "Page sections",
      description: "Add, remove, reorder and hide sections to build the page.",
      type: "array",
      of: [
        {
          type: "object",
          name: "introBlock",
          title: "Intro ('We blend and pack powdered beverages...')",
          fields: [
            defineField({ name: "hidden", title: "Hide this section", description: "Temporarily hide this section from the live site without deleting its content.", type: "boolean", initialValue: false }),
            defineField({ name: "paragraphs", title: "Body paragraphs", type: "array", of: [{ type: "text", rows: 3 }] }),
            defineField({ name: "image", title: "Photo", type: "image", options: { hotspot: true } }),
          ],
          preview: { prepare: () => ({ title: "Intro", subtitle: "Section" }) },
        },
        {
          type: "object",
          name: "offerBlock",
          title: "'What we blend'",
          fields: [
            defineField({ name: "hidden", title: "Hide this section", description: "Temporarily hide this section from the live site without deleting its content.", type: "boolean", initialValue: false }),
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({ name: "bullets", title: "Bullets", type: "array", of: [{ type: "string" }] }),
            defineField({ name: "image", title: "Photo", type: "image", options: { hotspot: true } }),
          ],
          preview: { prepare: () => ({ title: "What we blend", subtitle: "Section" }) },
        },
        {
          type: "object",
          name: "channelsBlock",
          title: "'Who we work with' channels",
          description: "The brief lists these channels without a description for each (unlike the coffee page's sectors), so this renders as a plain name+icon grid rather than name+body tiles.",
          fields: [
            defineField({ name: "hidden", title: "Hide this section", description: "Temporarily hide this section from the live site without deleting its content.", type: "boolean", initialValue: false }),
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({
              name: "channels",
              title: "Channels",
              type: "array",
              of: [
                {
                  type: "object",
                  name: "channel",
                  fields: [
                    defineField({ name: "name", title: "Name", type: "string" }),
                    defineField({ name: "icon", title: "Icon", type: "string", options: { list: ["Storefront", "Coffee", "ForkKnife", "Package", "Warehouse", "Gift"] } }),
                  ],
                },
              ],
            }),
          ],
          preview: { prepare: () => ({ title: "Who we work with (channels)", subtitle: "Section" }) },
        },
        {
          type: "object",
          name: "scaleStatsBlock",
          title: "Group scale stats",
          fields: [
            defineField({ name: "hidden", title: "Hide this section", description: "Temporarily hide this section from the live site.", type: "boolean", initialValue: false }),
          ],
          preview: { prepare: () => ({ title: "Group scale stats", subtitle: "Fixed section - edit under Content library" }) },
        },
        {
          type: "object",
          name: "crossSellBlock",
          title: "Cross-sell to coffee (folded in)",
          fields: [
            defineField({ name: "hidden", title: "Hide this section", description: "Temporarily hide this section from the live site without deleting its content.", type: "boolean", initialValue: false }),
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({ name: "body", title: "Body", type: "text", rows: 3 }),
            defineField({ name: "linkLabel", title: "Link label", type: "string" }),
            defineField({ name: "href", title: "Link URL", type: "string" }),
          ],
          preview: { prepare: () => ({ title: "Cross-sell to coffee", subtitle: "Section" }) },
        },
        {
          type: "object",
          name: "closingCtaBlock",
          title: "Closing CTA band",
          fields: [
            defineField({ name: "hidden", title: "Hide this section", description: "Temporarily hide this section from the live site without deleting its content.", type: "boolean", initialValue: false }),
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({ name: "body", title: "Body", type: "text", rows: 2 }),
            defineField({ name: "ctaLabel", title: "CTA button label", type: "string" }),
          ],
          preview: { prepare: () => ({ title: "Closing CTA", subtitle: "Section" }) },
        },
      ],
    }),
  ],
  preview: { prepare() { return { title: "White Label Powdered Drinks page" }; } },
});
