import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Display } from './Display';

describe('Display', () => {
  it('renders value', () => {
    render(<Display value="123" subtitle="Standard" />);
    expect(screen.getByText('123')).toBeInTheDocument();
  });
});
