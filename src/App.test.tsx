// @vitest-environment jsdom
import { afterEach, describe, it, expect } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import App from './App'
import { studioNorth } from './portfolio'
afterEach(() => { cleanup(); localStorage.clear(); location.hash = '' })
describe('experience lab', () => {
  it('links to four usable experiments', () => { render(<App/>); expect(screen.getAllByRole('link', {name: /try experiment/i})).toHaveLength(4) })
  it('moves an intention and resets the living plan', () => { location.hash = '#living-plan'; render(<App/>); const select = screen.getByLabelText('Move Release the new version') as HTMLSelectElement; fireEvent.change(select, {target:{value:'Next'}}); expect((screen.getByLabelText('Move Release the new version') as HTMLSelectElement).value).toBe('Next'); fireEvent.click(screen.getByText('Reset this experiment')); expect((screen.getByLabelText('Move Release the new version') as HTMLSelectElement).value).toBe('Now') })
  it('shows capacity tradeoffs without changing the seed', () => { location.hash = '#playground'; render(<App/>); fireEvent.change(screen.getByLabelText('Ember capacity'), {target:{value:'8'}}); expect(screen.getByText('Over capacity')).toBeTruthy(); expect(studioNorth.products[3].name).toBe('Ember') })
})
