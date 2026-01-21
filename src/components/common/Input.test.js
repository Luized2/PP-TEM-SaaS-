import React from "react";
import { render, screen } from "@testing-library/react";
import Input from "./Input";

describe("Input Component", () => {
  test("renders label and input", () => {
    render(<Input name="test-input" label="Test Label" />);
    expect(screen.getByLabelText("Test Label")).toBeInTheDocument();
  });

  test("renders helper text when provided", () => {
    render(
      <Input
        name="test-input"
        label="Test Label"
        helperText="This is helper text"
      />
    );
    const helper = screen.getByText("This is helper text");
    expect(helper).toBeInTheDocument();
    expect(helper).toHaveClass("form-helper-text");

    const input = screen.getByLabelText("Test Label");
    // Check that aria-describedby contains the helper ID
    const describedBy = input.getAttribute("aria-describedby");
    expect(describedBy).toMatch(/helper/);
  });

  test("renders error message and connects with aria-describedby", () => {
    render(
      <Input
        name="test-input"
        label="Test Label"
        error="Error message"
        touched={true}
      />
    );
    const error = screen.getByText("Error message");
    expect(error).toBeInTheDocument();

    const input = screen.getByLabelText("Test Label");
    const describedBy = input.getAttribute("aria-describedby");
    expect(describedBy).toMatch(/error/);
  });

  test("connects both helper text and error to aria-describedby", () => {
    render(
      <Input
        name="test-input"
        label="Test Label"
        helperText="Helper text"
        error="Error message"
        touched={true}
      />
    );
    const input = screen.getByLabelText("Test Label");
    const describedBy = input.getAttribute("aria-describedby");

    expect(describedBy).toMatch(/helper/);
    expect(describedBy).toMatch(/error/);
  });
});
