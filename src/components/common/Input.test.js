import React from 'react';
import { render, screen } from '@testing-library/react';
import Input from './Input';

describe('Input Component', () => {
  test('renders input with label', () => {
    render(<Input name="test-input" label="Test Label" />);
    const input = screen.getByRole('textbox', { name: /test label/i });
    expect(input).toBeInTheDocument();
  });

  test('renders helper text and associates it with input', () => {
    const helperText = 'This is helpful text';
    render(
      <Input
        name="test-input-helper"
        label="Label"
        helperText={helperText}
      />
    );

    const input = screen.getByRole('textbox', { name: /label/i });
    const helper = screen.getByText(helperText);

    expect(helper).toBeInTheDocument();
    expect(helper).toHaveClass('form-helper-text');

    // Check accessibility
    const describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).toBeDefined();
    // The ID of the helper text should be in aria-describedby
    expect(helper.id).toBeTruthy();
    expect(describedBy).toContain(helper.id);
  });

  test('renders both error and helper text when present', () => {
    const helperText = 'Helpful info';
    const errorText = 'Error message';

    render(
      <Input
        name="test-complex"
        label="Label"
        helperText={helperText}
        error={errorText}
        touched={true}
      />
    );

    const input = screen.getByRole('textbox', { name: /label/i });
    const describedBy = input.getAttribute('aria-describedby');

    expect(screen.getByText(helperText)).toBeInTheDocument();
    expect(screen.getByText(errorText)).toBeInTheDocument();

    // Should point to both
    expect(describedBy).toContain('input-test-complex-error'); // Known ID pattern for error
    expect(describedBy).toContain('input-test-complex-helper'); // Expected ID pattern for helper
  });
});
