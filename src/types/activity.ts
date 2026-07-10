import { z } from 'zod'

export const activitySchema = z.object({
  title: z.string(),
  description: z.string().nullable(),
  post_link: z.string().nullable(),
  date: z.string(),
})

export type Activity = z.infer<typeof activitySchema>
