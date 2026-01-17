import React from 'react';
import { render, screen } from '@testing-library/react';
import Button from '../Button';

describe('Button Component', () => {
  test('renders spinner when loading', () => {
    render(<Button loading>Submit</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();

    // Check if spinner is present and accessible within the button
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();
    expect(button).toContainElement(spinner);
    expect(spinner).toHaveTextContent(/carregando/i);
  });

  test('renders children when not loading', () => {
    render(<Button>Submit</Button>);
    expect(screen.getByText('Submit')).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
