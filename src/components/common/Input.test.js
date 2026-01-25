import React from 'react';
import { render, screen } from '@testing-library/react';
import Input from './Input';

describe('Input Component', () => {
  test('renders input with label', () => {
    render(<Input name="test-input" label="Test Label" />);

    const input = screen.getByLabelText('Test Label');
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('name', 'test-input');
  });

  test('displays error message and sets aria-invalid', () => {
    render(
      <Input
        name="test-input"
        label="Test Label"
        error="Invalid input"
        touched={true}
      />
    );

    const input = screen.getByLabelText('Test Label');
    const errorMessage = screen.getByRole('alert');

    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', 'input-test-input-error');
    expect(errorMessage).toHaveTextContent('Invalid input');
  });

  test('displays helper text and sets aria-describedby', () => {
    render(
      <Input
        name="test-input"
        label="Test Label"
        helperText="This is some help text"
      />
    );

    const helperText = screen.getByText('This is some help text');
    const input = screen.getByLabelText('Test Label');

    expect(helperText).toBeInTheDocument();
    expect(input).toHaveAttribute('aria-describedby', 'input-test-input-helper');
  });

  test('combines error and helper text in aria-describedby', () => {
    render(
      <Input
        name="test-input"
        label="Test Label"
        error="Invalid input"
        touched={true}
        helperText="This is some help text"
      />
    );

    const input = screen.getByLabelText('Test Label');
    const describedBy = input.getAttribute('aria-describedby');

    expect(describedBy).toContain('input-test-input-error');
    expect(describedBy).toContain('input-test-input-helper');
  });
});
