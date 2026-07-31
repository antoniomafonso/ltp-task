import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import QuantitySelect from "./QuantitySelect";

describe("QuantitySelect", () => {
  it("renders the current quantity", () => {
    render(
      <QuantitySelect
        quantity={3}
        onQuantityChange={vi.fn()}
        onRemove={vi.fn()}
      />,
    );

    expect(screen.getByText("3")).toBeTruthy();
  });

  it("calls onQuantityChange with quantity + 1", () => {
    const onQuantityChange = vi.fn();

    render(
      <QuantitySelect
        quantity={3}
        onQuantityChange={onQuantityChange}
        onRemove={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByText("+"));

    expect(onQuantityChange).toHaveBeenCalledWith(4);
  });

  it("calls onQuantityChange with quantity - 1", () => {
    const onQuantityChange = vi.fn();

    render(
      <QuantitySelect
        quantity={3}
        onQuantityChange={onQuantityChange}
        onRemove={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByText("−"));

    expect(onQuantityChange).toHaveBeenCalledWith(2);
  });

  it("does not decrease below 1", () => {
    const onQuantityChange = vi.fn();

    render(
      <QuantitySelect
        quantity={1}
        onQuantityChange={onQuantityChange}
        onRemove={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByText("−"));

    expect(onQuantityChange).toHaveBeenCalledWith(1);
  });

  it("calls onRemove when clicking the remove button", () => {
    const onRemove = vi.fn();

    render(
      <QuantitySelect
        quantity={2}
        onQuantityChange={vi.fn()}
        onRemove={onRemove}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /remove item/i }));

    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});
