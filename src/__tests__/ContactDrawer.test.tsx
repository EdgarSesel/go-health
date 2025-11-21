import { render, screen, fireEvent } from '@testing-library/react';
import { ContactDrawer } from '@/components/layout/ContactDrawer';
import { useUIStore } from '@/store/useUIStore';

// Mock Framer Motion to avoid animation issues in tests
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, className, onClick, ...props }: any) => (
      <div className={className} onClick={onClick} data-testid="motion-div">
        {children}
      </div>
    ),
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

// Mock Lucide Icons
jest.mock('lucide-react', () => ({
  X: () => <svg data-testid="icon-x" />,
}));

describe('ContactDrawer Component', () => {
  // Helper to reset store
  beforeEach(() => {
    const store = useUIStore.getState();
    store.closeContact();
  });

  it('does not render when store state is closed', () => {
    render(<ContactDrawer />);
    // Should be empty because isContactOpen is false by default
    const title = screen.queryByText('Contact Us');
    expect(title).not.toBeInTheDocument();
  });

  it('renders when store state is open', () => {
    // 1. Manually set the store to open
    useUIStore.setState({ isContactOpen: true });
    
    render(<ContactDrawer />);
    
    // 2. Check if the drawer content appears
    expect(screen.getByText('Contact Us')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Your Name')).toBeInTheDocument();
  });

  it('closes the drawer when X button is clicked', () => {
    // 1. Open Drawer
    useUIStore.setState({ isContactOpen: true });
    render(<ContactDrawer />);

    // 2. Find close button (the X icon wrapper)
    // Since we mocked the X icon, we look for the button containing it
    const closeBtn = screen.getByTestId('icon-x').closest('button');
    
    // 3. Click it
    fireEvent.click(closeBtn!);

    // 4. Check store state
    expect(useUIStore.getState().isContactOpen).toBe(false);
  });
});