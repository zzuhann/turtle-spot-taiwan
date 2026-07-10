import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { setMediaQueryMatches } from './setup'
import { swipeHorizontally } from './pointer'

const reducedMotion = '(prefers-reduced-motion: reduce)'

it('controls reduced-motion matches', () => {
  setMediaQueryMatches(reducedMotion, true)
  expect(window.matchMedia(reducedMotion).matches).toBe(true)

  setMediaQueryMatches(reducedMotion, false)
  expect(window.matchMedia(reducedMotion).matches).toBe(false)
})

it('notifies the matchMedia onchange handler', () => {
  const mediaQuery = window.matchMedia(reducedMotion)
  const onChange = vi.fn()
  mediaQuery.onchange = onChange

  setMediaQueryMatches(reducedMotion, true)

  expect(onChange).toHaveBeenCalledWith(
    expect.objectContaining({ matches: true, media: reducedMotion }),
  )
})

it('dispatches a horizontal pointer gesture', async () => {
  const moves: number[] = []
  const user = userEvent.setup()
  const { getByRole } = render(
    <div role="region" onPointerMove={(event) => moves.push(event.clientX)} />,
  )

  await swipeHorizontally(user, getByRole('region'), -60)

  expect(moves).toContain(40)
})
