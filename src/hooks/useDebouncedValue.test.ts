import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useDebouncedValue } from './useDebouncedValue';

describe('useDebouncedValue', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('solo actualiza cuando el valor deja de cambiar', () => {
    const { result, rerender } = renderHook(({ value }) => useDebouncedValue(value, 300), {
      initialProps: { value: 'l' },
    });

    rerender({ value: 'lu' });
    act(() => {
      vi.advanceTimersByTime(200);
    });
    rerender({ value: 'luk' });
    act(() => {
      vi.advanceTimersByTime(200);
    });

    // todavía no pasaron 300ms desde la última tecla
    expect(result.current).toBe('l');

    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(result.current).toBe('luk');
  });
});
