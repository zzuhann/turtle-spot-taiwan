import { render, screen } from '@testing-library/react'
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
