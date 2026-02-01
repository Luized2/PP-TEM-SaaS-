import React from 'react';
import { render, screen } from '@testing-library/react';
import Input from './Input';

describe('Input Component', () => {
  test('renders label correctly', () => {
    render(<Input name="test" label="Test Label" />);
    expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
  });

  test('renders error message and connects with aria-describedby', () => {
    render(
      <Input
        name="test"
        label="Test Label"
        error="Error message"
        touched={true}
      />
    );
    const input = screen.getByLabelText('Test Label');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    // Expect aria-describedby to contain the error ID
    expect(input.getAttribute('aria-describedby')).toContain('input-test-error');
    expect(screen.getByText('Error message')).toBeInTheDocument();
  });

  test('renders helper text and connects with aria-describedby', () => {
    render(
      <Input
        name="test"
        label="Test Label"
        helperText="Helper message"
      />
    );
    const input = screen.getByLabelText('Test Label');
    expect(screen.getByText('Helper message')).toBeInTheDocument();
    expect(input).toHaveAttribute('aria-describedby', 'input-test-helper');
  });

  test('connects both error and helper text with aria-describedby', () => {
    render(
      <Input
        name="test"
        label="Test Label"
        error="Error message"
        touched={true}
        helperText="Helper message"
      />
    );
    const input = screen.getByLabelText('Test Label');
    const describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).toContain('input-test-error');
    expect(describedBy).toContain('input-test-helper');
  });
});
