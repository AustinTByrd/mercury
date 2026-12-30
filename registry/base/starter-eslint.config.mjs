import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

import { mercury } from "./guardrails/index.mjs"

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // Mercury Guardrails. Pass { names: ["Acme Cloud"] } for product names that
  // keep their capitals, or { icons: "lucide" } if you swapped the icon set.
  ...mercury(),
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
])
