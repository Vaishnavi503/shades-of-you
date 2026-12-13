// INTEGRATION TEST: router + context + protected route
import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from '../components/ProtectedRoute'
import { renderWithProviders, loginAs } from './test-utils'

const routes = (
  <Routes>
    <Route path="/login" element={<p>Login page</p>} />
    <Route path="/dashboard" element={<ProtectedRoute><p>Secret dashboard</p></ProtectedRoute>} />
  </Routes>
)

describe('ProtectedRoute', () => {
  it('sends logged-out users to the login page', () => {
    renderWithProviders(routes, { route: '/dashboard' })
    expect(screen.getByText('Login page')).toBeInTheDocument()
    expect(screen.queryByText('Secret dashboard')).not.toBeInTheDocument()
  })
  it('lets logged-in users through', () => {
    loginAs()
    renderWithProviders(routes, { route: '/dashboard' })
    expect(screen.getByText('Secret dashboard')).toBeInTheDocument()
  })
})