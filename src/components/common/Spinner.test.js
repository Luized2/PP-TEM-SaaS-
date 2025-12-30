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

  test("renders with custom accessibility label", () => {
    render(<Spinner label="Processando..." />);
    const spinner = screen.getByRole("status");
    expect(spinner).toHaveTextContent("Processando...");
  });

  test("applies correct size classes", () => {
    const { container } = render(<Spinner size="large" />);
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const spinnerDiv = container.firstChild;
    expect(spinnerDiv).toHaveClass("spinner-large");
  });
});
