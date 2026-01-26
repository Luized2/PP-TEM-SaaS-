import React from 'react';
import { render, screen } from '@testing-library/react';
import Input from './Input';

describe('Input Component', () => {
  test('renders label and input', () => {
    render(<Input name="test-input" label="Test Label" />);
    expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  test('renders helper text when provided', () => {
    const helperText = 'This is a helper text';
    render(<Input name="test-input" label="Test Label" helperText={helperText} />);

    const helperElement = screen.getByText(helperText);
    expect(helperElement).toBeInTheDocument();
    expect(helperElement).toHaveClass('form-helper-text');
  });

  test('associates helper text with input via aria-describedby', () => {
    const helperText = 'This is a helper text';
    render(<Input name="test-input" label="Test Label" helperText={helperText} />);

    const input = screen.getByRole('textbox');
    const helperElement = screen.getByText(helperText);

    expect(input).toHaveAttribute('aria-describedby', expect.stringContaining(helperElement.id));
  });

  test('renders error message and links it', () => {
    const errorMessage = 'Error occurred';
    render(<Input name="test-input" label="Test Label" error={errorMessage} touched={true} />);

    const input = screen.getByRole('textbox');
    const errorElement = screen.getByRole('alert');

    expect(errorElement).toHaveTextContent(errorMessage);
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', expect.stringContaining(errorElement.id));
  });
});
