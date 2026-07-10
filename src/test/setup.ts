import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(cleanup)

class ObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  value: ObserverMock,
})
Object.defineProperty(window, 'ResizeObserver', {
  writable: true,
  value: ObserverMock,
})

const mediaQueries = new Map<string, MediaQueryList>()

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string): MediaQueryList => {
    const existing = mediaQueries.get(query)
    if (existing) return existing

    const target = new EventTarget()
    const mediaQuery = target as MediaQueryList
    Object.defineProperties(mediaQuery, {
      matches: { value: false, writable: true },
      media: { value: query },
      onchange: { value: null, writable: true },
    })
    mediaQuery.addListener = (listener) =>
      target.addEventListener('change', listener as EventListener)
    mediaQuery.removeListener = (listener) =>
      target.removeEventListener('change', listener as EventListener)
    mediaQueries.set(query, mediaQuery)
    return mediaQuery
  },
})

export function setMediaQueryMatches(query: string, matches: boolean) {
  const mediaQuery = window.matchMedia(query)
  Object.defineProperty(mediaQuery, 'matches', {
    value: matches,
    writable: true,
  })
  const event = new Event('change')
  Object.assign(event, { matches, media: query })
  mediaQuery.dispatchEvent(event)
  mediaQuery.onchange?.call(mediaQuery, event as MediaQueryListEvent)
}
