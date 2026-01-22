import React from 'react';
import { render, screen } from '@testing-library/react';
import Input from './Input';

describe('Input Component', () => {
  test('renders input with label', () => {
    render(<Input name="test-input" label="Test Label" />);
    const inputElement = screen.getByLabelText(/Test Label/i);
    expect(inputElement).toBeInTheDocument();
  });

  test('renders helper text when provided', () => {
    render(<Input name="test-input" label="Test Label" helperText="This is helper text" />);
    const helperText = screen.getByText(/This is helper text/i);
    expect(helperText).toBeInTheDocument();
  });

  test('links helper text via aria-describedby', () => {
    render(<Input name="test-input" label="Test Label" helperText="This is helper text" />);
    const inputElement = screen.getByLabelText(/Test Label/i);
    const helperText = screen.getByText(/This is helper text/i);

    const helperTextId = helperText.getAttribute('id');
    expect(helperTextId).toBeTruthy();
    expect(inputElement).toHaveAttribute('aria-describedby', expect.stringContaining(helperTextId));
  });
});
