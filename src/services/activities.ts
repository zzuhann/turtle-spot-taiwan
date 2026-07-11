import { z } from 'zod'
import { activitySchema, type Activity } from '../types/activity'

const activitiesQuery = `
  query Activities {
    activities {
      title
      description
      post_link
      date
    }
  }
`

const graphqlErrorSchema = z.object({
  errors: z.array(z.object({ message: z.string() })).min(1),
})

const activitiesResponseSchema = z.object({
  data: z.object({ activities: z.array(activitySchema) }),
})

export async function fetchActivities(): Promise<Activity[]> {
  const endpoint = import.meta.env.VITE_GRAPHQL_ENDPOINT

  if (!endpoint) throw new Error('VITE_GRAPHQL_ENDPOINT is not configured')

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: activitiesQuery }),
  })

  if (!response.ok)
    throw new Error(`Activities request failed: ${response.status}`)

  const result: unknown = await response.json()
  const graphqlError = graphqlErrorSchema.safeParse(result)

  if (graphqlError.success)
    throw new Error(
      graphqlError.data.errors.map((e) => e.message).join('; '),
    )

  const parsed = activitiesResponseSchema.safeParse(result)
  if (!parsed.success) throw new Error('Invalid activities response')

  return parsed.data.data.activities
}
