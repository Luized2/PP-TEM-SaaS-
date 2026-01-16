import React from 'react';
import { render, screen } from '@testing-library/react';
import Spinner from './Spinner';

describe('Spinner Component', () => {
  test('renders with role="status"', () => {
    render(<Spinner />);
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();
  });

  test('contains default visually hidden text', () => {
    render(<Spinner />);
    // Note: getByRole('status') will find the element with role="status"
    // We check if it contains the text, even if hidden visually
    const spinner = screen.getByRole('status');
    expect(spinner).toHaveTextContent('Carregando...');
  });

  test('accepts custom label', () => {
    render(<Spinner label="A processar..." />);
    const spinner = screen.getByRole('status');
    expect(spinner).toHaveTextContent('A processar...');
  });
});
