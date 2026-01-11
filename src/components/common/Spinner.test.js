import React from "react";
import { render, screen } from "@testing-library/react";
import Spinner from "./Spinner";

describe("Spinner", () => {
  test("renders with correct accessibility role", () => {
    render(<Spinner />);
    const spinner = screen.getByRole("status");
    expect(spinner).toBeInTheDocument();
  });

  test("contains accessible loading text", () => {
    render(<Spinner />);
    const spinner = screen.getByRole("status");
    expect(spinner).toHaveTextContent("Carregando...");
  });

  test("accepts custom label", () => {
    render(<Spinner label="Loading data..." />);
    const spinner = screen.getByRole("status");
    expect(spinner).toHaveTextContent("Loading data...");
  });
});
