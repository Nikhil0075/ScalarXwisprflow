import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname),
      "server-only": path.resolve(__dirname, "tests/stubs/server-only.ts"),
    },
  },
  // tsconfig keeps JSX for Next; tests that render a component need it compiled.
  oxc: { jsx: { runtime: "automatic" } },
  test: { testTimeout: 30_000 },
});
