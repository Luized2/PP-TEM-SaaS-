import React from "react";
import { render, screen } from "@testing-library/react";
import Spinner from "./Spinner";

describe("Spinner Component", () => {
  test("renders with default accessibility role and label", () => {
    render(<Spinner />);

    // Check for the role="status"
    const spinner = screen.getByRole("status");
    expect(spinner).toBeInTheDocument();

    // Check for the visually hidden text "Carregando..."
    expect(spinner).toHaveTextContent("Carregando...");
  });

  test("renders with custom label", () => {
    const customLabel = "Processing...";
    render(<Spinner label={customLabel} />);

    const spinner = screen.getByRole("status");
    expect(spinner).toHaveTextContent(customLabel);
  });

  test("applies size classes correctly", () => {
    const { container } = render(<Spinner size="small" />);

    // Check if the div has the spinner-small class
    // Note: React Testing Library encourages testing by role/text,
    // but we need to check the class for visual styling verification.
    // However, since we are testing implementation details (classes),
    // we can access the element directly.
    expect(container.firstChild).toHaveClass("spinner-small");
  });
});
