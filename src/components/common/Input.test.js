import React from "react";
import { render, screen } from "@testing-library/react";
import Input from "./Input";

describe("Input Component", () => {
  test("renders label correctly", () => {
    render(<Input name="email" label="Email Address" />);
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
  });

  test("renders helper text when provided", () => {
    render(
      <Input
        name="password"
        label="Password"
        helperText="Password must be at least 8 characters."
      />
    );
    expect(
      screen.getByText(/Password must be at least 8 characters./i)
    ).toBeInTheDocument();
  });

  test("associates helper text via aria-describedby", () => {
    render(
      <Input
        name="username"
        label="Username"
        helperText="Enter your unique username."
      />
    );
    const input = screen.getByLabelText(/Username/i);
    expect(input).toHaveAttribute("aria-describedby", expect.stringContaining("helper"));
  });

  test("associates both error and helper text via aria-describedby", () => {
    render(
      <Input
        name="username"
        label="Username"
        helperText="Enter your unique username."
        error="Username is required."
        touched={true}
      />
    );
    const input = screen.getByLabelText(/Username/i);
    const describedBy = input.getAttribute("aria-describedby");
    expect(describedBy).toContain("helper");
    expect(describedBy).toContain("error");
  });
});
