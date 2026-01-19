import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    caseStudies: defineCollection({
      type: 'page',
      source: 'case-studies/**/*.md',
      schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.string(),
        heroImage: z.string().optional(),
        stats: z.array(z.object({
          label: z.string(),
          value: z.string()
        })).optional()
      })
    })
  }
})
