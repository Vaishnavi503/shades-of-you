// UI TESTS: small reusable components
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Field from '../components/Field'
import Modal from '../components/Modal'
import Status from '../components/Status'

describe('Field', () => {
  it('shows the label', () => {
    render(<Field label="Email" value="" onChange={() => {}} />)
    expect(screen.getByText('Email')).toBeInTheDocument()
  })
  it('shows an error message and marks the input invalid', () => {
    render(<Field label="Email" value="" onChange={() => {}} error="Enter a valid email" />)
    expect(screen.getByText('Enter a valid email')).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toHaveClass('invalid')
  })
})

describe('Modal', () => {
  it('renders nothing when closed', () => {
    render(<Modal open={false} onClose={() => {}}>Hello</Modal>)
    expect(screen.queryByText('Hello')).not.toBeInTheDocument()
  })
  it('closes on Escape key', () => {
    const onClose = vi.fn()
    render(<Modal open onClose={onClose}>Hello</Modal>)
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(onClose).toHaveBeenCalled()
  })
  it('closes when clicking the X button but not the content', () => {
    const onClose = vi.fn()
    render(<Modal open onClose={onClose}>Hello</Modal>)
    fireEvent.click(screen.getByText('Hello'))
    expect(onClose).not.toHaveBeenCalled()
    fireEvent.click(screen.getByLabelText('Close'))
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})

describe('Status', () => {
  it('shows a loading message', () => {
    render(<Status loading />)
    expect(screen.getByText('Loading…')).toBeInTheDocument()
  })
  it('shows the error and a working retry button', () => {
    const retry = vi.fn()
    render(<Status error="Network down" retry={retry} />)
    expect(screen.getByText(/Network down/)).toBeInTheDocument()
    fireEvent.click(screen.getByText('Try again'))
    expect(retry).toHaveBeenCalled()
  })
})