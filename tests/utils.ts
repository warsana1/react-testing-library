import { rest } from "msw";
import { server } from "./mocks/server";

export const simulateDelay = (endpoint: string) => {
  server.use(
    rest.get(endpoint, (req, res, ctx) => {
      return res(ctx.delay(1000), ctx.json([]));
    })
  );
};

export const simulateError = (endpoint: string) => {
  server.use(
    rest.get(endpoint, (req, res, ctx) => {
      return res(ctx.status(500));
    })
  );
};
