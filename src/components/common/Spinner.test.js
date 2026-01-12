import React from "react";
import { render, screen } from "@testing-library/react";
import Spinner from "./Spinner";

describe("Spinner Component", () => {
  test("renders with default accessibility role and label", () => {
    render(<Spinner />);
    const spinner = screen.getByRole("status");
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveTextContent("Carregando...");
  });

  test("renders with custom label", () => {
    render(<Spinner label="Loading data..." />);
    const spinner = screen.getByRole("status");
    expect(spinner).toHaveTextContent("Loading data...");
  });

  test("applies size class correctly", () => {
    render(<Spinner size="large" />);
    const spinner = screen.getByRole("status");
    expect(spinner).toHaveClass("spinner-large");
  });

  test("applies custom class correctly", () => {
    render(<Spinner className="custom-spinner" />);
    const spinner = screen.getByRole("status");
    expect(spinner).toHaveClass("custom-spinner");
  });
});
