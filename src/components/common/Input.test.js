import React from 'react';
import { render, screen } from '@testing-library/react';
import Input from './Input';

describe('Input Component', () => {
  test('renders helper text when provided', () => {
    render(<Input name="test-input" label="Test Label" helperText="This is some helper text" />);

    const helperText = screen.getByText('This is some helper text');
    expect(helperText).toBeInTheDocument();
    expect(helperText).toHaveClass('form-helper-text');
  });

  test('aria-describedby links to helper text', () => {
    render(<Input name="test-input" label="Test Label" helperText="Helper text" />);

    const input = screen.getByLabelText('Test Label');
    const helperText = screen.getByText('Helper text');

    expect(input).toHaveAttribute('aria-describedby', helperText.id);
  });

  test('aria-describedby links to both helper text and error', () => {
    render(
      <Input
        name="test-input"
        label="Test Label"
        helperText="Helper text"
        error="Error message"
        touched={true}
      />
    );

    const input = screen.getByLabelText('Test Label');
    const helperText = screen.getByText('Helper text');
    const errorMessage = screen.getByText('Error message');

    const describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).toContain(helperText.id);
    expect(describedBy).toContain(errorMessage.id);
  });
});
