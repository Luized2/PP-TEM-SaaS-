import React from 'react';
import { render, screen } from '@testing-library/react';
import Input from './Input';

describe('Input Component', () => {
  test('renders label and input', () => {
    render(<Input name="email" label="Email Address" />);
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
  });

  test('associates error message with input via aria-describedby', () => {
    render(
      <Input
        name="email"
        label="Email"
        error="Invalid email"
        touched={true}
      />
    );
    const input = screen.getByLabelText(/Email/i);
    const error = screen.getByText("Invalid email");

    expect(error).toBeInTheDocument();
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', expect.stringContaining('error'));
  });

  test('renders helper text and associates it with input', () => {
    const helperText = "We'll never share your email.";
    render(<Input name="email" label="Email" helperText={helperText} />);

    // This should fail currently
    const helperElement = screen.getByText(helperText);
    expect(helperElement).toBeInTheDocument();

    const input = screen.getByLabelText(/Email/i);
    // aria-describedby should contain the helper text id
    expect(input).toHaveAttribute('aria-describedby');
  });
});
