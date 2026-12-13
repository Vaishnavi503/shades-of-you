// INTEGRATION TESTS: several components working together through context
import { describe, it, expect, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navbar from '../components/Navbar'
import ProductCard from '../components/ProductCard'
import Shop from '../pages/Shop'
import { useApp } from '../context/AppContext'
import { renderWithProviders, sampleProducts } from './test-utils'

function CartHarness() {
  const { addToCart } = useApp()
  return (
    <>
      <Navbar />
      <ProductCard p={sampleProducts[0]} onAdd={addToCart} />
    </>
  )
}

describe('Add to Bag', () => {
  it('updates the bag count in the navbar and saves the cart', async () => {
    renderWithProviders(<CartHarness />)
    const bagLink = screen.getByRole('link', { name: /bag/i })
    expect(bagLink).toHaveTextContent('0')

    await userEvent.click(screen.getByText('Add to Bag'))
    await userEvent.click(screen.getByText('Add to Bag'))

    expect(bagLink).toHaveTextContent('2')
    const saved = JSON.parse(localStorage.getItem('sy_cart'))
    expect(saved[0].qty).toBe(2)
  })
})

describe('Shop page', () => {
  const mockProducts = () => {
    global.fetch = vi.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve(sampleProducts) }))
  }

  it('loads products from the API and shows them', async () => {
    mockProducts()
    renderWithProviders(<Shop />, { route: '/shop' })
    expect(await screen.findByText('Vitamin C Serum')).toBeInTheDocument()
    expect(screen.getByText('Gel Moisturiser')).toBeInTheDocument()
  })

  it('shows an error with a retry button when the API fails', async () => {
    global.fetch = vi.fn(() => Promise.resolve({ ok: false, status: 500 }))
    renderWithProviders(<Shop />, { route: '/shop' })
    expect(await screen.findByText(/Request failed \(500\)/)).toBeInTheDocument()
    expect(screen.getByText('Try again')).toBeInTheDocument()
  })

  it('filters products with the (debounced) search box', async () => {
    mockProducts()
    renderWithProviders(<Shop />, { route: '/shop' })
    await screen.findByText('Vitamin C Serum')

    await userEvent.type(screen.getByPlaceholderText('Search products…'), 'sunscreen')

    expect(await screen.findByText('1 products in All')).toBeInTheDocument()
    expect(screen.getByText('Daily Sunscreen SPF 50')).toBeInTheDocument()
    expect(screen.queryByText('Vitamin C Serum')).not.toBeInTheDocument()
  })

  it('filters by category from the URL (?cat=)', async () => {
    mockProducts()
    renderWithProviders(<Shop />, { route: '/shop?cat=moisturiser' })
    expect(await screen.findByText('Gel Moisturiser')).toBeInTheDocument()
    expect(screen.queryByText('Vitamin C Serum')).not.toBeInTheDocument()
  })
})