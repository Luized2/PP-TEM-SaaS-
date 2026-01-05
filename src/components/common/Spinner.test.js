import React from 'react';
import { render, screen } from '@testing-library/react';
import Spinner from './Spinner';

describe('Spinner Component', () => {
  test('renders without crashing', () => {
    render(<Spinner />);
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();
  });

  test('contains default accessible text', () => {
    render(<Spinner />);
    const hiddenText = screen.getByText('Carregando...');
    expect(hiddenText).toBeInTheDocument();
    expect(hiddenText).toHaveClass('visually-hidden');
  });

  test('contains custom accessible text', () => {
    render(<Spinner label="Loading data..." />);
    const hiddenText = screen.getByText('Loading data...');
    expect(hiddenText).toBeInTheDocument();
  });

  test('applies size classes correctly', () => {
    const { container } = render(<Spinner size="large" />);
    // Since the role is on the container div, we can check its class
    const spinner = container.firstChild;
    expect(spinner).toHaveClass('spinner-large');
  });
});
