import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import App from './App'
import { queryClient } from './lib/queryClient'
import { swipeHorizontally } from './test/pointer'

function mockActivitiesResponse(activities: unknown[]) {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ data: { activities } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    ),
  )
}

beforeEach(() => {
  vi.stubEnv('VITE_GRAPHQL_ENDPOINT', 'https://example.test/graphql')
  mockActivitiesResponse([])
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  queryClient.clear()
})

describe('App static layout', () => {
  it('renders every page section with the agreed anchor ids', () => {
    render(<App />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(document.getElementById('information')).toBeInTheDocument()
    expect(document.getElementById('turtle-carousel')).toBeInTheDocument()
    expect(document.getElementById('favorite-dive-site')).toBeInTheDocument()
    expect(document.getElementById('witness-story')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('gives content images accessible names and intrinsic dimensions', () => {
    render(<App />)

    const images = [
      screen.getByRole('img', { name: '海中悠游的綠蠵龜淡定哥' }),
      screen.getByRole('img', { name: '淡定哥左臉辨識照' }),
      screen.getByRole('img', { name: '淡定哥右臉辨識照' }),
      screen.getByRole('img', { name: '綠蠵龜游過珊瑚礁' }),
    ]

    for (const image of images) {
      expect(image).toHaveAttribute('width')
      expect(image).toHaveAttribute('height')
    }
  })

  it('provides responsive sources for large turtle photos', () => {
    const { container } = render(<App />)

    expect(
      container.querySelectorAll('picture source[media]').length,
    ).toBeGreaterThanOrEqual(4)
  })
})

describe('Phase 3 navigation', () => {
  it('opens the menu and closes it after Escape or an anchor click', async () => {
    const user = userEvent.setup()
    render(<App />)

    const menuButton = screen.getByRole('button', { name: '開啟選單' })
    expect(menuButton).not.toHaveAttribute('aria-controls')
    await user.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    expect(menuButton).toHaveAttribute('aria-controls', 'site-navigation')
    expect(menuButton.querySelector('img')).toHaveAttribute(
      'src',
      '/icons/close.svg',
    )
    expect(
      screen.getByRole('navigation', { name: '頁面導覽' }),
    ).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(menuButton.querySelector('img')).toHaveAttribute(
      'src',
      '/icons/menu.svg',
    )

    await user.click(menuButton)
    const link = screen.getByRole('link', { name: '目擊回報' })
    expect(link).toHaveAttribute('href', '#witness-story')
    await user.click(link)
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('Phase 3 marquees', () => {
  it('duplicates hidden visual text while exposing each heading once', () => {
    render(<App />)

    for (const name of ['Information', 'Favorite Dive Site', 'Witness Story']) {
      const heading = screen.getByRole('heading', { name })
      const track = heading.querySelector('.marquee-track')

      expect(track).toHaveAttribute('aria-hidden', 'true')
      expect(track?.children).toHaveLength(2)
      expect(track?.children[0].textContent).toBe(
        track?.children[1].textContent,
      )
    }
  })
})

describe('Phase 3 turtle image carousel', () => {
  it('keeps arrows, dots and the current image in sync', async () => {
    const user = userEvent.setup()
    render(<App />)
    const dots = screen.getByRole('group', { name: /照片導覽/ })

    expect(dots).toHaveAccessibleName('照片導覽，第 2 張，共 6 張')
    await user.click(screen.getAllByRole('button', { name: '下一張照片' })[0])
    expect(dots).toHaveAccessibleName('照片導覽，第 3 張，共 6 張')
    await user.click(screen.getAllByRole('button', { name: '上一張照片' })[0])
    expect(dots).toHaveAccessibleName('照片導覽，第 2 張，共 6 張')
    await user.click(screen.getByRole('button', { name: '顯示第 5 張照片' }))
    expect(dots).toHaveAccessibleName('照片導覽，第 5 張，共 6 張')
  })

  it('loops at both ends', async () => {
    const user = userEvent.setup()
    render(<App />)
    const dots = screen.getByRole('group', { name: /照片導覽/ })

    await user.click(screen.getByRole('button', { name: '顯示第 1 張照片' }))
    await user.click(screen.getAllByRole('button', { name: '上一張照片' })[0])
    expect(dots).toHaveAccessibleName('照片導覽，第 6 張，共 6 張')
    await user.click(screen.getAllByRole('button', { name: '下一張照片' })[0])
    expect(dots).toHaveAccessibleName('照片導覽，第 1 張，共 6 張')
  })

  it('auto-advances after five seconds and resets after user input', () => {
    vi.useFakeTimers()
    render(<App />)
    const dots = screen.getByRole('group', { name: /照片導覽/ })

    act(() => vi.advanceTimersByTime(5000))
    expect(dots).toHaveAccessibleName('照片導覽，第 3 張，共 6 張')
    act(() => screen.getAllByRole('button', { name: '下一張照片' })[0].click())
    act(() => vi.advanceTimersByTime(4999))
    expect(dots).toHaveAccessibleName('照片導覽，第 4 張，共 6 張')
    act(() => vi.advanceTimersByTime(1))
    expect(dots).toHaveAccessibleName('照片導覽，第 5 張，共 6 張')
  })
})

describe('Phase 4 witness story data', () => {
  const activity = {
    title: '小琉球海龜目擊',
    description: '在美人洞附近發現一隻成年綠蠵龜。',
    post_link: 'https://example.com/post',
    date: '2026-06-01',
  }

  it('shows date, title, description and a safe VIEW POST link once the query resolves', async () => {
    mockActivitiesResponse([activity])
    render(<App />)

    expect(await screen.findByText(activity.date)).toBeInTheDocument()
    expect(screen.getByText(activity.title)).toBeInTheDocument()
    expect(screen.getByText(activity.description)).toBeInTheDocument()

    const link = screen.getByRole('link', { name: 'VIEW POST' })
    expect(link).toHaveAttribute('href', activity.post_link)
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('hides the description and VIEW POST link when they are null', async () => {
    mockActivitiesResponse([
      { ...activity, description: null, post_link: null },
    ])
    render(<App />)

    expect(await screen.findByText(activity.title)).toBeInTheDocument()
    expect(screen.queryByText(activity.description)).not.toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: 'VIEW POST' }),
    ).not.toBeInTheDocument()
  })
})

describe('Phase 4 witness story query states', () => {
  afterEach(() => {
    queryClient.setDefaultOptions({
      queries: { retry: 1, staleTime: 5 * 60 * 1000 },
    })
  })

  it('shows a status-role loading state while the query is in flight', async () => {
    let resolveFetch: (response: Response) => void = () => {}
    vi.stubGlobal(
      'fetch',
      vi.fn().mockReturnValue(
        new Promise<Response>((resolve) => {
          resolveFetch = resolve
        }),
      ),
    )

    render(<App />)

    expect(screen.getByRole('status')).toHaveTextContent('目擊動態載入中')

    resolveFetch(
      new Response(JSON.stringify({ data: { activities: [] } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    )
    await screen.findByText('目前沒有目擊動態')
  })

  it('shows an alert-role error state when the request fails', async () => {
    queryClient.setDefaultOptions({ queries: { retry: false } })
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response('', { status: 500 })),
    )

    render(<App />)

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Activities request failed: 500',
    )
  })

  it('shows an empty state when there are no activities', async () => {
    mockActivitiesResponse([])

    render(<App />)

    expect(await screen.findByText('目前沒有目擊動態')).toBeInTheDocument()
  })
})

describe('Phase 4 witness story pagination', () => {
  const activities = [
    {
      title: '花瓶岩目擊',
      description: '第一則敘述',
      post_link: 'https://example.com/a',
      date: '2026-01-01',
    },
    {
      title: '美人洞目擊',
      description: '第二則敘述',
      post_link: null,
      date: '2026-02-01',
    },
    {
      title: '雅埠角目擊',
      description: null,
      post_link: 'https://example.com/c',
      date: '2026-03-01',
    },
  ]

  it('moves forward with the next button and loops after the last page', async () => {
    mockActivitiesResponse(activities)
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText(activities[0].title)

    const next = screen.getByRole('button', { name: '下一則目擊動態' })
    await user.click(next)
    expect(screen.getByText(activities[1].title)).toBeInTheDocument()

    await user.click(next)
    expect(screen.getByText(activities[2].title)).toBeInTheDocument()

    await user.click(next)
    expect(screen.getByText(activities[0].title)).toBeInTheDocument()
  })

  it('moves backward with the previous button and loops before the first page', async () => {
    mockActivitiesResponse(activities)
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText(activities[0].title)

    const previous = screen.getByRole('button', { name: '上一則目擊動態' })
    await user.click(previous)
    expect(screen.getByText(activities[2].title)).toBeInTheDocument()
  })

  it('switches pages on a horizontal swipe', async () => {
    mockActivitiesResponse(activities)
    const user = userEvent.setup()
    const { container } = render(<App />)
    await screen.findByText(activities[0].title)

    const article = container.querySelector('#witness-story article')!

    await swipeHorizontally(user, article, -80)
    expect(screen.getByText(activities[1].title)).toBeInTheDocument()

    await swipeHorizontally(user, article, 80)
    expect(screen.getByText(activities[0].title)).toBeInTheDocument()
  })

  it('advances or rewinds when tapping the right or left half of the card', async () => {
    mockActivitiesResponse(activities)
    const user = userEvent.setup()
    const { container } = render(<App />)
    await screen.findByText(activities[0].title)

    const article = container.querySelector('#witness-story article')!
    const rightZone = article.querySelector('.right-0')!
    const leftZone = article.querySelector('.left-0')!

    await user.click(rightZone)
    expect(screen.getByText(activities[1].title)).toBeInTheDocument()

    await user.click(leftZone)
    expect(screen.getByText(activities[0].title)).toBeInTheDocument()
  })

  it('keeps the button, gesture and autoplay index in sync and restarts the six-second timer after interaction', async () => {
    vi.useFakeTimers()
    mockActivitiesResponse(activities)
    render(<App />)
    await act(() => vi.advanceTimersByTimeAsync(0))
    expect(screen.getByText(activities[0].title)).toBeInTheDocument()

    await act(() => vi.advanceTimersByTimeAsync(6000))
    expect(screen.getByText(activities[1].title)).toBeInTheDocument()

    act(() => screen.getByRole('button', { name: '下一則目擊動態' }).click())
    expect(screen.getByText(activities[2].title)).toBeInTheDocument()

    await act(() => vi.advanceTimersByTimeAsync(5999))
    expect(screen.getByText(activities[2].title)).toBeInTheDocument()
    await act(() => vi.advanceTimersByTimeAsync(1))
    expect(screen.getByText(activities[0].title)).toBeInTheDocument()
  })
})
