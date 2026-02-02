import React from "react";
import { render, screen } from "@testing-library/react";
import Input from "./Input";

describe("Input Component", () => {
  test("renders helper text when provided", () => {
    render(<Input name="test-input" label="Test Label" helperText="This is helper text" />);

    const helperText = screen.getByText("This is helper text");
    expect(helperText).toBeInTheDocument();
    expect(helperText).toHaveClass("form-helper-text");
  });

  test("links helper text to input via aria-describedby", () => {
    render(<Input name="test-input" label="Test Label" helperText="This is helper text" />);

    const input = screen.getByLabelText("Test Label");
    const helperText = screen.getByText("This is helper text");

    expect(input).toHaveAttribute("aria-describedby", helperText.id);
  });

  test("links both error and helper text via aria-describedby", () => {
    render(
      <Input
        name="test-input"
        label="Test Label"
        helperText="This is helper text"
        error="This is an error"
        touched={true}
      />
    );

    const input = screen.getByLabelText("Test Label");
    const helperText = screen.getByText("This is helper text");
    const errorText = screen.getByText("This is an error");

    const describedBy = input.getAttribute("aria-describedby");
    expect(describedBy).toContain(helperText.id);
    expect(describedBy).toContain(errorText.id);
  });

  test("does not render helper text when not provided", () => {
    const { container } = render(<Input name="test-input" label="Test Label" />);

    // Check that no element with class 'form-helper-text' exists
    const helperElements = container.getElementsByClassName("form-helper-text");
    expect(helperElements.length).toBe(0);
  });
});
