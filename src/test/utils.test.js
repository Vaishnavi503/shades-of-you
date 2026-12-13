// UNIT TESTS: plain functions from src/utils.js
import { describe, it, expect } from 'vitest'
import { inr, catLabel } from '../utils'

describe('inr()', () => {
  it('adds the rupee sign', () => {
    expect(inr(899)).toBe('₹899')
  })
  it('uses Indian number grouping (lakhs)', () => {
    expect(inr(150000)).toBe('₹1,50,000')
  })
  it('rounds decimals', () => {
    expect(inr(1299.6)).toBe('₹1,300')
  })
})

describe('catLabel()', () => {
  it('turns a slug into a readable label', () => {
    expect(catLabel('lip-balm')).toBe('Lip Balm')
  })
  it('falls back to the slug if the category is unknown', () => {
    expect(catLabel('unknown')).toBe('unknown')
  })
})