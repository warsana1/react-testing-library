import {
  render,
  screen,
  waitForElementToBeRemoved,
} from "@testing-library/react";

import { rest } from "msw";
import ProductList from "../../src/components/ProductList";
import AllProviders from "../AllProviders";
import { db } from "../mocks/db";
import { server } from "../mocks/server";

describe("ProductList", () => {
  const productIds: number[] = [];
  beforeAll(() => {
    [1, 2, 3].forEach(() => {
      const product = db.product.create();
      productIds.push(product.id);
    });
  });

  afterAll(() => {
    db.product.deleteMany({ where: { id: { in: productIds } } });
  });

  it("should render the list of products", async () => {
    render(<ProductList />, { wrapper: AllProviders });

    const items = await screen.findAllByRole("listitem");
    expect(items.length).toBeGreaterThan(0);
  });

  it("should render no products available if no product is found", async () => {
    // 2. Gunakan rest.get dan res(ctx.json([]))
    server.use(
      rest.get("/products", (req, res, ctx) => {
        return res(ctx.json([]));
      })
    );
    render(<ProductList />, { wrapper: AllProviders });

    const message = await screen.findByText(/no products/i);
    expect(message).toBeInTheDocument();
  });

  it("should render error message if there is an error", async () => {
    // 3. Gunakan ctx.status(500) untuk simulasi error
    server.use(
      rest.get("/products", (req, res, ctx) => {
        return res(ctx.status(500));
      })
    );
    render(<ProductList />, { wrapper: AllProviders });

    const message = await screen.findByText(/error/i);
    expect(message).toBeInTheDocument();
  });

  it("should render a loading indicator when fetching data", async () => {
    // 4. Gunakan ctx.delay() di dalam res()
    server.use(
      rest.get("/products", (req, res, ctx) => {
        return res(ctx.delay(1000), ctx.json([]));
      })
    );

    render(<ProductList />, { wrapper: AllProviders });

    expect(await screen.findByText(/loading/i)).toBeInTheDocument();
  });

  it("should remove the loading indicator after data is fetched", async () => {
    render(<ProductList />, { wrapper: AllProviders });

    await waitForElementToBeRemoved(() => screen.queryByText(/loading/i));
  });

  it("should remove the loading indicator when fetching data is fail ", async () => {
    // 5. Konsisten menggunakan rest.get
    server.use(
      rest.get("/products", (req, res, ctx) => {
        return res(ctx.status(500));
      })
    );

    render(<ProductList />, { wrapper: AllProviders });

    await waitForElementToBeRemoved(() => screen.queryByText(/loading/i));
  });
});
