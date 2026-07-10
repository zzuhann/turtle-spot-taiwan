import type { UserEvent } from '@testing-library/user-event'

export function swipeHorizontally(
  user: UserEvent,
  target: Element,
  distance: number,
  startX = 100,
) {
  return user.pointer([
    { target, coords: { clientX: startX, clientY: 0 } },
    { keys: '[MouseLeft>]', target },
    { target, coords: { clientX: startX + distance, clientY: 0 } },
    { keys: '[/MouseLeft]', target },
  ])
}
