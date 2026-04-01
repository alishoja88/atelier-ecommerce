import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

vi.mock("framer-motion", () => ({
  motion: {
    span: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => {
      const { layoutId, transition, ...rest } = props as Record<string, unknown>;
      void layoutId;
      void transition;
      return <span {...rest}>{children}</span>;
    },
  },
}));

import Pagination from "@/components/shop/Pagination";

describe("Pagination", () => {
  it("renders correct page numbers", () => {
    render(<Pagination currentPage={1} totalPages={4} onPageChange={vi.fn()} />);
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("4")).toBeInTheDocument();
  });

  it("highlights current page", () => {
    render(<Pagination currentPage={2} totalPages={4} onPageChange={vi.fn()} />);
    const page2Button = screen.getByText("2").closest("button");
    expect(page2Button?.className).toContain("border-foreground");
    expect(page2Button?.className).toContain("text-white");
  });

  it("disables prev on first page", () => {
    render(<Pagination currentPage={1} totalPages={5} onPageChange={vi.fn()} />);
    const prevBtn = screen.getByLabelText("Previous page");
    expect(prevBtn).toBeDisabled();
  });

  it("disables next on last page", () => {
    render(<Pagination currentPage={5} totalPages={5} onPageChange={vi.fn()} />);
    const nextBtn = screen.getByLabelText("Next page");
    expect(nextBtn).toBeDisabled();
  });

  it("calls onPageChange with correct page number", () => {
    const onChange = vi.fn();
    render(<Pagination currentPage={1} totalPages={5} onPageChange={onChange} />);
    fireEvent.click(screen.getByText("3"));
    expect(onChange).toHaveBeenCalledWith(3);
  });

  it("calls onPageChange via next button", () => {
    const onChange = vi.fn();
    render(<Pagination currentPage={2} totalPages={5} onPageChange={onChange} />);
    fireEvent.click(screen.getByLabelText("Next page"));
    expect(onChange).toHaveBeenCalledWith(3);
  });

  it("calls onPageChange via prev button", () => {
    const onChange = vi.fn();
    render(<Pagination currentPage={3} totalPages={5} onPageChange={onChange} />);
    fireEvent.click(screen.getByLabelText("Previous page"));
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it("shows ellipsis for large page counts", () => {
    render(<Pagination currentPage={5} totalPages={10} onPageChange={vi.fn()} />);
    const dots = screen.getAllByText("...");
    expect(dots.length).toBeGreaterThanOrEqual(1);
  });

  it("returns null when totalPages is 1", () => {
    const { container } = render(<Pagination currentPage={1} totalPages={1} onPageChange={vi.fn()} />);
    expect(container.innerHTML).toBe("");
  });
});
