import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import App from './App'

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
