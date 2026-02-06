import React from "react";
import { render, screen } from "@testing-library/react";
import Spinner from "./Spinner";

describe("Spinner Component", () => {
  test("renders with role='status'", () => {
    render(<Spinner />);
    const spinner = screen.getByRole("status");
    expect(spinner).toBeInTheDocument();
  });

  test("contains accessible label text", () => {
    render(<Spinner />);
    expect(screen.getByText("Carregando...")).toBeInTheDocument();
  });

  test("accepts custom label", () => {
    render(<Spinner label="Processando..." />);
    expect(screen.getByText("Processando...")).toBeInTheDocument();
  });

  test("renders correct size class", () => {
    render(<Spinner size="large" />);
    const spinner = screen.getByRole("status");
    expect(spinner).toHaveClass("spinner-large");
  });
});
