// UNIT TEST: custom hook
import { describe, it, expect, vi, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import useDebounce from '../hooks/useDebounce'

describe('useDebounce', () => {
  afterEach(() => vi.useRealTimers())

  it('only updates the value after the delay', () => {
    vi.useFakeTimers()
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 300), {
      initialProps: { value: 'ser' },
    })
    expect(result.current).toBe('ser')

    rerender({ value: 'serum' })
    expect(result.current).toBe('ser') // not yet

    act(() => vi.advanceTimersByTime(300))
    expect(result.current).toBe('serum') // now updated
  })
})