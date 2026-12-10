import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"

export default defineConfig({
  collections: {
    portfolio: defineCollection({
      label: "Portfolio",
      titleField: "name",
      body: false,
      schema: z.object({
        name: fields.text(),
        industry: fields.text(),
        services: fields.text(),
        description: fields.textarea(),
        image: fields.image(),
        alt: fields.text(),
        headline: fields.text(),
        intro: fields.textarea(),
        challenge: fields.textarea(),
        approach: fields.textarea(),
        deliverables: z.array(z.string().min(1)).min(1),
        details: fields.textarea(),
        result: fields.textarea(),
        technology: fields.text(),
        externalUrl: fields.url(),
        layout: z.enum(["feature", "split", "split-reverse"]).default("split"),
        status: z.enum(["draft", "published"]).default("published"),
        next: z.string().optional(),
        quote: z.string().optional(),
        metaDescription: z.string().optional(),
        quoteAttribution: z.string().optional(),
      }),
    }),
  },
})
