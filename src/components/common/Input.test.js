import React from "react";
import { render, screen } from "@testing-library/react";
import Input from "./Input";
import "@testing-library/jest-dom";

describe("Input Component", () => {
  test("renders label correctly", () => {
    render(<Input name="test" label="Test Label" />);
    expect(screen.getByLabelText("Test Label")).toBeInTheDocument();
  });

  test("renders helper text when provided and no error", () => {
    render(<Input name="test" label="Test" helperText="Helpful text" />);
    const helper = screen.getByText("Helpful text");
    expect(helper).toBeInTheDocument();
    expect(helper).toHaveClass("input-helper-text");

    const input = screen.getByLabelText("Test");
    expect(input).toHaveAttribute("aria-describedby", "input-test-helper");
  });

  test("does not render helper text when error is present and touched", () => {
    render(
      <Input
        name="test"
        label="Test"
        helperText="Helpful text"
        error="Error message"
        touched={true}
      />
    );

    expect(screen.queryByText("Helpful text")).not.toBeInTheDocument();
    expect(screen.getByText("Error message")).toBeInTheDocument();

    const input = screen.getByLabelText("Test");
    expect(input).toHaveAttribute("aria-describedby", "input-test-error");
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  test("renders helper text if error is present but not touched", () => {
    render(
      <Input
        name="test"
        label="Test"
        helperText="Helpful text"
        error="Error message"
        touched={false}
      />
    );

    expect(screen.getByText("Helpful text")).toBeInTheDocument();
    expect(screen.queryByText("Error message")).not.toBeInTheDocument();

    const input = screen.getByLabelText("Test");
    expect(input).toHaveAttribute("aria-describedby", "input-test-helper");
    expect(input).toHaveAttribute("aria-invalid", "false");
  });
});
