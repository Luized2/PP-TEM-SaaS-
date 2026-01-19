import React from 'react';
import { render, screen } from '@testing-library/react';
import Spinner from './Spinner';

describe('Spinner', () => {
  test('renders with accessible role and label', () => {
    render(<Spinner />);

    // This should fail initially because role="status" is missing
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();

    // This should also fail initially because the text is missing
    expect(screen.getByText('Carregando...')).toBeInTheDocument();
  });

  test('renders with custom label', () => {
    render(<Spinner label="Processando..." />);

    expect(screen.getByText('Processando...')).toBeInTheDocument();
  });
});
