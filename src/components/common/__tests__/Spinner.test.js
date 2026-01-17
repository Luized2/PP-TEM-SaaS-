import React from 'react';
import { render, screen } from '@testing-library/react';
import Spinner from '../Spinner';

describe('Spinner Component', () => {
  test('renders with correct accessibility attributes', () => {
    render(<Spinner />);
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();
    // Use a regex or exact match depending on what we implement.
    // For now, let's check if there is some accessible text.
    expect(spinner).toHaveTextContent(/carregando/i);
  });
});
