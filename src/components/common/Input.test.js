import React from 'react';
import { render, screen } from '@testing-library/react';
import Input from './Input';

describe('Input Component', () => {
  test('renders with label', () => {
    render(<Input name="test-input" label="Test Label" />);
    const input = screen.getByLabelText('Test Label');
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('name', 'test-input');
  });

  test('renders error message and links with aria-describedby', () => {
    const errorMsg = 'This field is required';
    render(
      <Input
        name="test-input"
        label="Test Label"
        error={errorMsg}
        touched={true}
      />
    );
    const input = screen.getByLabelText('Test Label');
    const error = screen.getByRole('alert');

    expect(error).toHaveTextContent(errorMsg);
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', 'input-test-input-error');
  });

  test('renders helper text and links with aria-describedby', () => {
    const helperText = 'This is some helpful text';
    render(
      <Input
        name="test-input"
        label="Test Label"
        helperText={helperText}
      />
    );
    const input = screen.getByLabelText('Test Label');
    const helper = screen.getByText(helperText);

    expect(helper).toBeInTheDocument();
    expect(helper).toHaveClass('form-helper-text');
    expect(input).toHaveAttribute('aria-describedby', 'input-test-input-helper');
  });

  test('renders both error and helper text in aria-describedby', () => {
    const helperText = 'Helper text';
    const errorMsg = 'Error message';
    render(
      <Input
        name="test-input"
        label="Test Label"
        helperText={helperText}
        error={errorMsg}
        touched={true}
      />
    );
    const input = screen.getByLabelText('Test Label');

    const describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).toContain('input-test-input-error');
    expect(describedBy).toContain('input-test-input-helper');
  });
});
