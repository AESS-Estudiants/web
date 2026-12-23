import { screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { join } from '~/content/join'
import { renderWithRouter } from '~/test/render'
import { Options } from './Options'

const [first, second] = join.options.items

function renderOptions(hidden: boolean) {
  const items = [first, { ...second, hidden }] as typeof join.options.items
  renderWithRouter(<Options options={{ ...join.options, items }} />)
}

it('leaves out the options marked as hidden', () => {
  renderOptions(true)
  expect(screen.getAllByRole('article')).toHaveLength(1)
  expect(screen.queryByRole('heading', { name: second?.title })).not.toBeInTheDocument()
})

it('shows an option again once it is no longer hidden', () => {
  renderOptions(false)
  expect(screen.getAllByRole('article')).toHaveLength(2)
  expect(screen.getByRole('heading', { name: second?.title })).toBeInTheDocument()
})
