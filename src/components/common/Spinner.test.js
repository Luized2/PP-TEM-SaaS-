import React from "react";
import { render, screen } from "@testing-library/react";
import Spinner from "./Spinner";

describe("Spinner Component", () => {
  test("renders with default accessibility attributes", () => {
    render(<Spinner />);
    const spinner = screen.getByRole("status");
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveTextContent("Carregando...");
  });

  test("renders with custom label", () => {
    render(<Spinner label="Loading..." />);
    const spinner = screen.getByRole("status");
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveTextContent("Loading...");
  });

  test("applies size class", () => {
    render(<Spinner size="large" />);
    const spinner = screen.getByRole("status");
    expect(spinner).toHaveClass("spinner-large");
  });
});
