import { render, screen } from '@testing-library/react';
import { Hero } from '@/features/landing/Hero';

describe('Hero Component', () => {
  it('renders the main heading correctly', () => {
    render(<Hero />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('Fast Forward from Insight to Impact');
  });

  it('renders the hero image', () => {
    render(<Hero />);
    const image = screen.getByRole('img', { name: /hero/i });
    expect(image).toBeInTheDocument();
  });
});