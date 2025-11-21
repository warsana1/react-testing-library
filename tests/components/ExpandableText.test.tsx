import { render, screen, fireEvent } from "@testing-library/react";
import ExpandableText from "../../src/components/ExpandableText";

describe("ExpandableText", () => {
  const longText = "a".repeat(300);
  const shortText = "short text";

  it("should render full text if the length is <= 255", () => {
    render(<ExpandableText text={shortText} />);
    expect(screen.getByText(shortText)).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("should show truncated text initially if > 255 chars", () => {
    render(<ExpandableText text={longText} />);
    const truncated = longText.substring(0, 255) + "...";
    expect(screen.getByText(truncated)).toBeInTheDocument();
  });

  it("should show full text after clicking Show More", () => {
    render(<ExpandableText text={longText} />);

    fireEvent.click(screen.getByRole("button", { name: /show more/i }));

    expect(screen.getByText(longText)).toBeInTheDocument();
    expect(screen.getByRole("button")).toHaveTextContent(/show less/i);
  });

  it("should collapse back when clicking Show Less", () => {
    render(<ExpandableText text={longText} />);

    const btn = screen.getByRole("button", { name: /show more/i });
    fireEvent.click(btn); // expand
    fireEvent.click(screen.getByRole("button", { name: /show less/i })); // collapse

    const truncated = longText.substring(0, 255) + "...";
    expect(screen.getByText(truncated)).toBeInTheDocument();
    expect(screen.getByRole("button")).toHaveTextContent(/show more/i);
  });
});
