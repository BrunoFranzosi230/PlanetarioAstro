import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Header } from './Header';

describe('Header Component', () => {
  it('should render the brand name correctly', () => {
    render(<Header />);
    const brandName = screen.getByText(/ASTRO Planetário/i);
    expect(brandName).toBeInTheDocument();
  });

  it('should have navigation links to Sessões and Loja', () => {
    render(<Header />);
    const sessionsLink = screen.getByRole('link', { name: /Sessões/i });
    const storeLink = screen.getByRole('link', { name: /Loja/i });

    expect(sessionsLink).toBeInTheDocument();
    expect(sessionsLink).toHaveAttribute('href', '#attractions');
    
    expect(storeLink).toBeInTheDocument();
    expect(storeLink).toHaveAttribute('href', '#store');
  });
});
