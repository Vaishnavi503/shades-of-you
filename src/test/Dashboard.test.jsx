// TESTED DASHBOARD COMPONENT SET (mini project, lectures 79-84)
import { describe, it, expect, beforeEach } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import Dashboard, { Overview, Bookings } from '../pages/Dashboard'
import { renderWithProviders, loginAs, testUser } from './test-utils'

const booking = {
  id: 'B101', date: '2099-01-15', slot: '10:00 AM', mode: 'Video call',
  concern: 'Acne', status: 'Confirmed', email: testUser.email,
}

const dashboardRoutes = (
  <Routes>
    <Route path="/dashboard" element={<Dashboard />}>
      <Route index element={<Overview />} />
      <Route path="bookings" element={<Bookings />} />
    </Route>
  </Routes>
)

describe('Dashboard', () => {
  beforeEach(() => loginAs())

  it('Overview greets the user and counts their bookings', () => {
    localStorage.setItem('sy_bookings', JSON.stringify([booking]))
    renderWithProviders(dashboardRoutes, { route: '/dashboard' })
    expect(screen.getByText(`Hello, ${testUser.name}`)).toBeInTheDocument()
    expect(screen.getByText('1 booking')).toBeInTheDocument()
  })

  it('nested route: the "My bookings" tab shows the bookings table', async () => {
    localStorage.setItem('sy_bookings', JSON.stringify([booking]))
    renderWithProviders(dashboardRoutes, { route: '/dashboard' })
    await userEvent.click(screen.getByRole('link', { name: 'My bookings' }))
    expect(screen.getByText('B101')).toBeInTheDocument()
  })

  it('shows an empty state when there are no bookings', () => {
    renderWithProviders(dashboardRoutes, { route: '/dashboard/bookings' })
    expect(screen.getByText('No bookings yet.')).toBeInTheDocument()
  })

  it('UPDATE: rescheduling changes the status', async () => {
    localStorage.setItem('sy_bookings', JSON.stringify([booking]))
    renderWithProviders(dashboardRoutes, { route: '/dashboard/bookings' })
    await userEvent.click(screen.getByText('Reschedule'))
    expect(screen.getByText('Reschedule B101')).toBeInTheDocument() // modal opened
    await userEvent.click(screen.getByText('2:00 PM'))
    await userEvent.click(screen.getByText('Save changes'))
    expect(screen.getByText('Rescheduled')).toBeInTheDocument()
    expect(screen.getByText(/2:00 PM/)).toBeInTheDocument()
  })

  it('DELETE: cancelling removes the booking', async () => {
    localStorage.setItem('sy_bookings', JSON.stringify([booking]))
    renderWithProviders(dashboardRoutes, { route: '/dashboard/bookings' })
    await userEvent.click(screen.getByText('Cancel'))
    expect(screen.queryByText('B101')).not.toBeInTheDocument()
    expect(screen.getByText('No bookings yet.')).toBeInTheDocument()
  })
})