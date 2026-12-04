import base from "@canac/oxc-config/oxlint";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [base],
  rules: {
    "typescript/only-throw-error": [
      "error",
      { allow: [{ from: "file", name: "Response", path: "worker-configuration.d.ts" }] },
    ],
  },
});
