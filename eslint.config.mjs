import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import vitest from "@vitest/eslint-plugin";

export default defineConfig([
  ...nextVitals,
  { files: ["tests/**"], ...vitest.configs.recommended },
]);
