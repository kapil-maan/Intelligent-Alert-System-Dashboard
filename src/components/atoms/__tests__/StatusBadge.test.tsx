import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { StatusBadge } from '../StatusBadge';

describe('StatusBadge', () => {
  it('renders OPEN status correctly', () => {
    render(<StatusBadge status="OPEN" />);
    expect(screen.getByText('Open')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveAttribute('aria-label', 'Status: Open');
  });

  it('renders ESCALATED status correctly', () => {
    render(<StatusBadge status="ESCALATED" />);
    expect(screen.getByText('Escalated')).toBeInTheDocument();
  });

  it('renders AUTO_CLOSED status correctly', () => {
    render(<StatusBadge status="AUTO_CLOSED" />);
    expect(screen.getByText('Auto-Closed')).toBeInTheDocument();
  });

  it('renders RESOLVED status correctly', () => {
    render(<StatusBadge status="RESOLVED" />);
    expect(screen.getByText('Resolved')).toBeInTheDocument();
  });

  it('supports small size variant', () => {
    render(<StatusBadge status="OPEN" size="sm" />);
    const badge = screen.getByRole('status');
    expect(badge.className).toContain('text-xs');
  });
});