import React from "react";
import { render, screen } from "@testing-library/react";
import Spinner from "./Spinner";

describe("Spinner Component", () => {
  test("renders with default props", () => {
    render(<Spinner />);
    const spinner = screen.getByRole("status");
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveClass("spinner");
    expect(spinner).toHaveClass("spinner-medium");
    expect(screen.getByText("Carregando...")).toBeInTheDocument();
  });

  test("renders with custom size", () => {
    render(<Spinner size="large" />);
    const spinner = screen.getByRole("status");
    expect(spinner).toHaveClass("spinner-large");
  });

  test("renders with custom label", () => {
    render(<Spinner label="Processing..." />);
    expect(screen.getByText("Processing...")).toBeInTheDocument();
  });

  test("renders with additional className", () => {
    render(<Spinner className="custom-class" />);
    const spinner = screen.getByRole("status");
    expect(spinner).toHaveClass("custom-class");
  });
});
