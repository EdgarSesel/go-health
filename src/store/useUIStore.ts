import { create } from 'zustand';

interface UIState {
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
  
  // New Contact State
  isContactOpen: boolean;
  openContact: () => void;
  closeContact: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isMobileMenuOpen: false,
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),

  // New Contact Actions
  isContactOpen: false,
  openContact: () => set({ isContactOpen: true }),
  closeContact: () => set({ isContactOpen: false }),
}));