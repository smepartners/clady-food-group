import { defineField, defineType } from "sanity";

// New (Nov 2026) singleton for src/app/(site)/private-label/coffee/page.tsx.
// Split out of the "White label copy" brief Zoe/Sonia supplied - keyword
// research (DiscoQuery, UK, checked 19 Nov 2026) found real search volume
// for white label/own label coffee terms, but none for "white label
// powdered drinks", "formats we pack into" or "innovation and blend
// development" on their own, so those three are folded into this page as
// sections rather than built as separate pages (see the sections below
// and the research doc for the full reasoning). SCALE_STATS reuses the
// shared `stat` documents, same as privateLabelPage.
//
// Rebuilt Nov 2026 (George: "make it so we can reorder sections from
// pages") - every block on the page, including the group-scale stats
// band (previously fixed, pulling from the shared stat documents), now
// lives in one `sections` array so the whole page can be dragged into
// any order. scaleStatsBlock carries only a `hidden` field - its content
// stays the repeatable stat documents, it exists purely so its position
// is part of the same reorderable list.
export default defineType({
  name: "whiteLabelCoffeePage",
  title: "Private Label Coffee page",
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
          title: "Intro ('We source, roast, blend and pack...')",
          fields: [
            defineField({ name: "hidden", title: "Hide this section", description: "Temporarily hide this section from the live site without deleting its content.", type: "boolean", initialValue: false }),
            defineField({ name: "paragraphs", title: "Body paragraphs", type: "array", of: [{ type: "text", rows: 3 }] }),
            defineField({ name: "image", title: "Photo", type: "image", options: { hotspot: true } }),
          ],
          preview: { prepare: () => ({ title: "Intro", subtitle: "Section" }) },
        },
        {
          type: "object",
          name: "sectorsBlock",
          title: "'Who we supply' sectors",
          fields: [
            defineField({ name: "hidden", title: "Hide this section", description: "Temporarily hide this section from the live site without deleting its content.", type: "boolean", initialValue: false }),
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({
              name: "sectors",
              title: "Sectors",
              type: "array",
              of: [
                {
                  type: "object",
                  name: "sector",
                  fields: [
                    defineField({ name: "name", title: "Name", type: "string" }),
                    defineField({ name: "body", title: "Body", type: "string" }),
                    defineField({ name: "icon", title: "Icon", type: "string", options: { list: ["Storefront", "Coffee", "ForkKnife", "Rocket", "Gift"] } }),
                    defineField({ name: "tone", title: "Tone", type: "string", options: { list: ["gold", "green", "olive"] } }),
                  ],
                },
              ],
            }),
          ],
          preview: { prepare: () => ({ title: "Who we supply (sectors)", subtitle: "Section" }) },
        },
        {
          type: "object",
          name: "offerBlock",
          title: "'What we can offer'",
          fields: [
            defineField({ name: "hidden", title: "Hide this section", description: "Temporarily hide this section from the live site without deleting its content.", type: "boolean", initialValue: false }),
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({ name: "bullets", title: "Bullets", type: "array", of: [{ type: "string" }] }),
            defineField({ name: "image", title: "Photo", type: "image", options: { hotspot: true } }),
          ],
          preview: { prepare: () => ({ title: "What we can offer", subtitle: "Section" }) },
        },
        {
          type: "object",
          name: "howItWorksBlock",
          title: "'How it works' steps",
          fields: [
            defineField({ name: "hidden", title: "Hide this section", description: "Temporarily hide this section from the live site without deleting its content.", type: "boolean", initialValue: false }),
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({ name: "intro", title: "Intro line", type: "string" }),
            defineField({
              name: "steps",
              title: "Steps",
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
          preview: { prepare: () => ({ title: "How it works", subtitle: "Section" }) },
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
          name: "formatsBlock",
          title: "Formats we pack into (folded in)",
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
            defineField({ name: "note", title: "Note", type: "string" }),
          ],
          preview: { prepare: () => ({ title: "Formats we pack into", subtitle: "Section" }) },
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
  preview: { prepare() { return { title: "Private Label Coffee page" }; } },
});
