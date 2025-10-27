import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import App from './App.jsx'

describe.skip('App (component test)', () => {
  it('renders heading', () => {
    render(<App />)
    const h1 = document.querySelector('h1')
    expect(h1?.textContent).toMatch(/Vite \+ React/i)
  })
})