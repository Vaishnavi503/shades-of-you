import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AppProvider } from '../context/AppContext'

// Renders a component inside the router + app context, like the real app does
export function renderWithProviders(ui, { route = '/' } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AppProvider>{ui}</AppProvider>
    </MemoryRouter>
  )
}

// Logs a test user in by putting them in localStorage before rendering
export const testUser = { name: 'Demo User', email: 'demo@shadesofyou.in' }
export function loginAs(user = testUser) {
  localStorage.setItem('sy_user', JSON.stringify(user))
}

// Sample products used by the integration tests
export const sampleProducts = [
  { id: 1, name: 'Vitamin C Serum', cat: 'serum', price: 1299, rating: 4.6, desc: 'Brightening serum', skin: ['Normal'], concerns: ['Dullness'], image: '' },
  { id: 2, name: 'Gel Moisturiser', cat: 'moisturiser', price: 899, rating: 4.4, desc: 'Light hydration', skin: ['Oily'], concerns: ['Dryness'], image: '' },
  { id: 3, name: 'Daily Sunscreen SPF 50', cat: 'spf', price: 699, rating: 4.8, desc: 'No white cast', skin: ['Normal'], concerns: ['Sun protection'], image: '' },
]