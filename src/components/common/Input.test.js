import React from 'react';
import { render, screen } from '@testing-library/react';
import Input from './Input';

describe('Input Component', () => {
  test('renders without crashing', () => {
    render(<Input name="test-input" />);
    const input = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();
  });

  test('renders helper text when provided', () => {
    render(<Input name="test-input" label="Test Label" helperText="Helpful info" />);
    // This will fail until implemented
    const helperText = screen.getByText('Helpful info');
    expect(helperText).toBeInTheDocument();
    expect(helperText).toHaveClass('form-helper-text');
  });

  test('associates helper text with input via aria-describedby', () => {
    render(<Input name="test-input" label="Test Label" helperText="Helpful info" />);
    const input = screen.getByLabelText('Test Label');
    // Expecting ID convention: input-{name}-helper
    expect(input).toHaveAttribute('aria-describedby', expect.stringContaining('input-test-input-helper'));
  });

  test('associates both error and helper text via aria-describedby', () => {
    render(
      <Input
        name="test-input"
        label="Test Label"
        helperText="Helpful info"
        error="Error message"
        touched={true}
      />
    );
    const input = screen.getByLabelText('Test Label');
    const description = input.getAttribute('aria-describedby');

    // Should contain both IDs
    expect(description).toContain('input-test-input-helper');
    expect(description).toContain('input-test-input-error');
  });
});
