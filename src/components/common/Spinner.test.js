import React from 'react';
import { render, screen } from '@testing-library/react';
import Spinner from './Spinner';

test('renders spinner with accessible role and text', () => {
  render(<Spinner />);

  // Check for the role="status"
  const spinner = screen.getByRole('status');
  expect(spinner).toBeInTheDocument();

  // Check for the hidden text "Carregando..."
  expect(spinner).toHaveTextContent('Carregando...');
});

test('renders spinner with custom label', () => {
  render(<Spinner label="Loading..." />);

  const spinner = screen.getByRole('status');
  expect(spinner).toHaveTextContent('Loading...');
});
