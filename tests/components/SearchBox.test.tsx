import { render, screen, fireEvent } from "@testing-library/react";
import SearchBox from "../../src/components/SearchBox";
import { vi } from "vitest";

describe("SearchBox", () => {
  it("should call onChange when pressing Enter with a value", () => {
    const onChange = vi.fn();

    render(<SearchBox onChange={onChange} />);

    const input = screen.getByPlaceholderText("Search...");

    // Simulate typing
    fireEvent.change(input, { target: { value: "apple" } });

    // Press Enter
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    expect(onChange).toHaveBeenCalledWith("apple");
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("should NOT call onChange if Enter is pressed but searchTerm is empty", () => {
    const onChange = vi.fn();

    render(<SearchBox onChange={onChange} />);

    const input = screen.getByPlaceholderText("Search...");

    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    expect(onChange).not.toHaveBeenCalled();
  });

  it("should update input value when typing", () => {
    const onChange = vi.fn();

    render(<SearchBox onChange={onChange} />);

    const input = screen.getByPlaceholderText("Search...");

    fireEvent.change(input, { target: { value: "banana" } });

    expect(input).toHaveValue("banana");
  });
});
