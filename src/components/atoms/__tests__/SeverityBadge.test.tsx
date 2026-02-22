import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { SeverityBadge } from '../SeverityBadge';

describe('SeverityBadge', () => {
  it('renders CRITICAL severity', () => {
    render(<SeverityBadge severity="CRITICAL" />);
    expect(screen.getByText('Critical')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveAttribute('aria-label', 'Severity: Critical');
  });

  it('renders WARNING severity', () => {
    render(<SeverityBadge severity="WARNING" />);
    expect(screen.getByText('Warning')).toBeInTheDocument();
  });

  it('renders INFO severity', () => {
    render(<SeverityBadge severity="INFO" />);
    expect(screen.getByText('Info')).toBeInTheDocument();
  });
});