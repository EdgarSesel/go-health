import { renderHook, act } from '@testing-library/react';
import { useUIStore } from '@/store/useUIStore';

describe('useUIStore', () => {
  // Reset the store before each test to ensure clean state
  beforeEach(() => {
    const { result } = renderHook(() => useUIStore());
    act(() => {
      result.current.closeMobileMenu();
      result.current.closeContact();
    });
  });

  it('should have default state closed', () => {
    const { result } = renderHook(() => useUIStore());
    expect(result.current.isMobileMenuOpen).toBe(false);
    expect(result.current.isContactOpen).toBe(false);
  });

  it('should toggle mobile menu', () => {
    const { result } = renderHook(() => useUIStore());

    // 1. Open it
    act(() => {
      result.current.toggleMobileMenu();
    });
    expect(result.current.isMobileMenuOpen).toBe(true);

    // 2. Close it via toggle
    act(() => {
      result.current.toggleMobileMenu();
    });
    expect(result.current.isMobileMenuOpen).toBe(false);
  });

  it('should handle contact drawer actions', () => {
    const { result } = renderHook(() => useUIStore());

    act(() => {
      result.current.openContact();
    });
    expect(result.current.isContactOpen).toBe(true);

    act(() => {
      result.current.closeContact();
    });
    expect(result.current.isContactOpen).toBe(false);
  });
});