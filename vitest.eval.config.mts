import { defineConfig } from "vitest/config";

// Evaluation sets call Claude for real, so they run on demand, not in `npm test`.
export default defineConfig({
  test: { include: ["evals/**/*.eval.ts"], environment: "node", fileParallelism: false },
});
