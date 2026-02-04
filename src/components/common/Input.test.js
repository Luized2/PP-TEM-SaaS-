import React from 'react';
import { render, screen } from '@testing-library/react';
import Input from './Input';

describe('Input Component', () => {
  test('renders helper text when provided', () => {
    const helperText = 'This is a helper text';
    render(<Input name="test-input" helperText={helperText} />);

    const helperElement = screen.getByText(helperText);
    expect(helperElement).toBeInTheDocument();
    expect(helperElement).toHaveClass('form-helper-text');
  });

  test('associates helper text with input via aria-describedby', () => {
    const helperText = 'Helper text';
    render(<Input name="test-input" helperText={helperText} />);

    const inputElement = screen.getByRole('textbox');
    const helperElement = screen.getByText(helperText);

    expect(inputElement).toHaveAttribute('aria-describedby', expect.stringContaining(helperElement.id));
  });

  test('associates both error and helper text via aria-describedby', () => {
    const helperText = 'Helper text';
    const errorText = 'Error message';
    render(
      <Input
        name="test-input"
        helperText={helperText}
        error={errorText}
        touched={true}
      />
    );

    const inputElement = screen.getByRole('textbox');
    const helperElement = screen.getByText(helperText);
    const errorElement = screen.getByText(errorText);

    const describedBy = inputElement.getAttribute('aria-describedby');
    expect(describedBy).toContain(helperElement.id);
    expect(describedBy).toContain(errorElement.id);
  });
});
