import { render, screen } from '@testing-library/react';
import Input from './Input';
import React from 'react';

test('renders input label', () => {
  render(<Input name="test" label="Test Label" />);
  const labelElement = screen.getByText(/Test Label/i);
  expect(labelElement).toBeInTheDocument();
});

test('renders helper text and links it with aria-describedby', () => {
  render(<Input name="test" label="Test Label" helperText="Helpful info" />);

  const helperText = screen.getByText("Helpful info");
  expect(helperText).toBeInTheDocument();

  const input = screen.getByRole('textbox');
  expect(input).toHaveAttribute('aria-describedby', expect.stringContaining('input-test-helper'));
});

test('renders error and helper text and links both', () => {
   render(
     <Input
       name="test"
       label="Test Label"
       helperText="Helpful info"
       error="Error message"
       touched={true}
     />
   );

   const input = screen.getByRole('textbox');
   // Should link both error and helper
   expect(input).toHaveAttribute('aria-describedby');
   const describedBy = input.getAttribute('aria-describedby');
   expect(describedBy).toContain('input-test-helper');
   expect(describedBy).toContain('input-test-error');
});
