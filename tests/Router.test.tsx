import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import routes from "../src/routes";
import { db } from "./mocks/db";

describe("Router", () => {
  it("should render the home page for /", () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/"],
    });
    render(<RouterProvider router={router} />);
    expect(screen.getByRole("heading", { name: /home/i })).toBeInTheDocument();
  });

  it("should render the products for /products", () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/products"],
    });
    render(<RouterProvider router={router} />);
    expect(
      screen.getByRole("heading", { name: /product/i }),
    ).toBeInTheDocument();
  });

  it("should render the product details for /products/:id", async () => {
    const product = db.product.create();
    const router = createMemoryRouter(routes, {
      initialEntries: ["/products/" + product.id],
    });
    render(<RouterProvider router={router} />);
    expect(
      await screen.findByRole("heading", { name: product.name }),
    ).toBeInTheDocument();
    db.product.delete({ where: { id: { equals: product.id } } });
  });

  it("should render not found for invalid product", () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/invalid-route"],
    });
    render(<RouterProvider router={router} />);
    expect(screen.getByText(/not found/i)).toBeInTheDocument();
  });

  it("should render an Admin page for /admin", () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/admin"],
    });
    render(<RouterProvider router={router} />);
    expect(screen.getByRole("heading", { name: /admin/i })).toBeInTheDocument();
  });
});
