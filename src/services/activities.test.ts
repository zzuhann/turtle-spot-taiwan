import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchActivities } from './activities'

const activity = {
  title: '海龜目擊紀錄',
  description: '小琉球海域',
  post_link: 'https://example.com/post',
  date: '2026-07-10',
}

function mockResponse(body: unknown) {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue(
      new Response(JSON.stringify(body), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    ),
  )
}

describe('fetchActivities', () => {
  beforeEach(() =>
    vi.stubEnv('VITE_GRAPHQL_ENDPOINT', 'https://example.test/graphql'),
  )
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it('returns activities that match the schema', async () => {
    mockResponse({ data: { activities: [activity] } })

    await expect(fetchActivities()).resolves.toEqual([activity])
  })

  it('accepts nullable description and post link', async () => {
    const nullableActivity = { ...activity, description: null, post_link: null }
    mockResponse({ data: { activities: [nullableActivity] } })

    await expect(fetchActivities()).resolves.toEqual([nullableActivity])
  })

  it.each([
    { ...activity, title: null },
    {
      description: activity.description,
      post_link: activity.post_link,
      date: activity.date,
    },
    { ...activity, date: 20260710 },
  ])('rejects an invalid required field', async (invalidActivity) => {
    mockResponse({ data: { activities: [invalidActivity] } })

    await expect(fetchActivities()).rejects.toThrow(
      'Invalid activities response',
    )
  })

  it.each([
    { activities: 'invalid' },
    { activities: [activity, { ...activity, date: null }] },
  ])('rejects an invalid activities collection', async (data) => {
    mockResponse({ data })

    await expect(fetchActivities()).rejects.toThrow(
      'Invalid activities response',
    )
  })

  it('reports GraphQL errors before validating activities', async () => {
    mockResponse({
      data: { activities: 'invalid' },
      errors: [{ message: 'GraphQL failed' }],
    })

    await expect(fetchActivities()).rejects.toThrow('GraphQL failed')
  })
})
