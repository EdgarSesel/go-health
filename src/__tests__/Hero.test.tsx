import { render, screen, fireEvent } from '@testing-library/react';
import { Header } from '@/components/layout/Header';

// Mock Next/Link
jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => {
    return <a href={href}>{children}</a>;
  };
});

// Mock Next/Image
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => <img {...props} />,
}));

describe('Header Component', () => {
  it('renders navigation links on desktop', () => {
    render(<Header />);
    expect(screen.getByText('Products')).toBeInTheDocument();
    expect(screen.getByText('Team')).toBeInTheDocument();
    expect(screen.getByText('Contact Us')).toBeInTheDocument();
  });

  it('toggles mobile menu when hamburger is clicked', () => {
    render(<Header />);
  
    const menuButton = screen.getByLabelText('Toggle menu');

    fireEvent.click(menuButton);

    fireEvent.click(menuButton); // Click again to close

  });
});