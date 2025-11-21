import { renderHook, act } from '@testing-library/react';
import { useUIStore } from '@/store/useUIStore';

describe('UI Store Logic', () => {
  // Reset store before each test
  beforeEach(() => {
    const { result } = renderHook(() => useUIStore());
    act(() => {
      result.current.closeMobileMenu();
      result.current.closeContact();
    });
  });

  it('should toggle the mobile menu', () => {
    const { result } = renderHook(() => useUIStore());

    expect(result.current.isMobileMenuOpen).toBe(false);

    act(() => {
      result.current.toggleMobileMenu();
    });

    expect(result.current.isMobileMenuOpen).toBe(true);

    act(() => {
      result.current.toggleMobileMenu();
    });

    expect(result.current.isMobileMenuOpen).toBe(false);
  });

  it('should open and close the contact drawer', () => {
    const { result } = renderHook(() => useUIStore());

    expect(result.current.isContactOpen).toBe(false);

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