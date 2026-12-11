import { defineField, defineType } from "sanity";

// New (Nov 2026, round 2 of Zoe's Private Label Coffee feedback) - George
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
// built on the Private Label Coffee page for the same no-search-volume
// reason that page folds them in rather than splitting them out (see
// whiteLabelCoffeePage.ts). crossSellBlock below links back there instead
// of duplicating that content.
export default defineType({
  name: "whiteLabelPowderedDrinksPage",
  title: "Private Label Powdered Drinks page",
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
          name: "howWePartnerBlock",
          title: "How we partner",
          fields: [
            defineField({ name: "hidden", title: "Hide this section", description: "Temporarily hide this section from the live site without deleting its content.", type: "boolean", initialValue: false }),
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({ name: "paragraphs", title: "Body paragraphs", type: "array", of: [{ type: "text", rows: 3 }] }),
          ],
          preview: { prepare: () => ({ title: "How we partner", subtitle: "Section" }) },
        },
        {
          type: "object",
          name: "formatsBlock",
          title: "Formats we pack into",
          fields: [
            defineField({ name: "hidden", title: "Hide this section", description: "Temporarily hide this section from the live site without deleting its content.", type: "boolean", initialValue: false }),
            defineField({ name: "heading", title: "Heading", type: "string" }),
            // Added Nov 2026 (round 2) - was a flat list of format names.
            // The client's "White label copy" brief has a full table here
            // (format / ideal for / typical uses), which the page wasn't
            // using at all - see the formatsBlock render case comment in
            // page.tsx.
            defineField({ name: "intro", title: "Intro line", type: "text", rows: 3 }),
            defineField({
              name: "formats",
              title: "Formats",
              type: "array",
              of: [
                {
                  type: "object",
                  name: "format",
                  fields: [
                    defineField({ name: "name", title: "Name", type: "string" }),
                    defineField({ name: "idealFor", title: "Ideal for", type: "string" }),
                    defineField({ name: "typicalUses", title: "Typical uses", type: "string" }),
                  ],
                },
              ],
            }),
            defineField({ name: "note", title: "Enquire tile text", type: "string" }),
          ],
          preview: { prepare: () => ({ title: "Formats we pack into", subtitle: "Section" }) },
        },
        {
          type: "object",
          name: "innovationBlock",
          title: "Innovation & blend development",
          fields: [
            defineField({ name: "hidden", title: "Hide this section", description: "Temporarily hide this section from the live site without deleting its content.", type: "boolean", initialValue: false }),
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({
              name: "cards",
              title: "Cards",
              type: "array",
              of: [
                {
                  type: "object",
                  name: "innovationCard",
                  fields: [
                    defineField({ name: "title", title: "Title", type: "string" }),
                    defineField({ name: "body", title: "Body", type: "text", rows: 3, description: "Shown only when the card has no tags below." }),
                    // Added Nov 2026 (round 2) alongside the page.tsx
                    // rebuild - the first card renders as a tag grid
                    // (trend icon + label per tag) rather than a body
                    // paragraph when this is filled in.
                    defineField({ name: "tags", title: "Tags (renders as an icon grid instead of body text)", type: "array", of: [{ type: "string" }] }),
                  ],
                },
              ],
            }),
            // Added Nov 2026 (round 2) - the client's own "White label
            // copy" brief has a third "Our development process"
            // subsection here (Brief, Development, Tasting and
            // refinement, Specification sign-off, Launch and
            // consistency) that hadn't made it onto the page - see the
            // innovationBlock render case comment in page.tsx.
            defineField({
              name: "process",
              title: "Our development process (steps)",
              type: "array",
              of: [
                {
                  type: "object",
                  name: "step",
                  fields: [
                    defineField({ name: "title", title: "Title", type: "string" }),
                    defineField({ name: "body", title: "Body", type: "string" }),
                  ],
                },
              ],
            }),
          ],
          preview: { prepare: () => ({ title: "Innovation & blend development", subtitle: "Section" }) },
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
          name: "ctaPairBlock",
          title: "CTA pair (two cards side by side)",
          description: "Two call-to-action cards shown side by side at the bottom of the page, e.g. the main enquiry CTA and a cross-sell to the other product page.",
          fields: [
            defineField({ name: "hidden", title: "Hide this section", description: "Temporarily hide this section from the live site without deleting its content.", type: "boolean", initialValue: false }),
            defineField({
              name: "cards",
              title: "Cards",
              type: "array",
              validation: (rule) => rule.max(2),
              of: [
                {
                  type: "object",
                  name: "ctaCard",
                  fields: [
                    defineField({ name: "heading", title: "Heading", type: "string" }),
                    defineField({ name: "body", title: "Body", type: "text", rows: 3 }),
                    defineField({ name: "ctaLabel", title: "Button label", type: "string" }),
                    defineField({ name: "href", title: "Button link", type: "string", initialValue: "/contact" }),
                    defineField({ name: "featured", title: "Main CTA (shown at 2/3 width)", type: "boolean", initialValue: false }),
                  ],
                },
              ],
            }),
          ],
          preview: { prepare: () => ({ title: "CTA pair", subtitle: "Section" }) },
        },
      ],
    }),
  ],
  preview: { prepare() { return { title: "Private Label Powdered Drinks page" }; } },
});
