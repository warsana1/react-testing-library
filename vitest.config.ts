import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "tests/setup.ts",
    server: {
      deps: {
        inline: [/msw/, /@mswjs\/data/, /until-async/],
      },
    },

    deps: {
      interopDefault: true,
    },
  },
});
