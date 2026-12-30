---
name: mercury
description: Use Mercury system foundations and conventions in this project. Trigger when building UI, adding shadcn components, working with surfaces/elevation, or deciding between official shadcn and Mercury items.
---

# Mercury

The reach-for table and the prohibitions are in `AGENTS.md`, or `MERCURY.md` in an app that already had one, and at https://mercury-ui-rust.vercel.app/llms.txt. Read that index before writing UI.

```bash
npx shadcn@latest create -n my-app -t next https://mercury-ui-rust.vercel.app/r/starter.json
npx shadcn@latest add https://mercury-ui-rust.vercel.app/r/setup.json --overwrite
npx shadcn@latest add @mercury/<item>
```

Bare names like `button` mean official shadcn. Mercury items use `@mercury/<item>`.

After changing UI, run `npm run lint` and fix every error. The Guardrails messages name the Mercury fix. Then open each changed page and check it at 390px, in dark mode, and with the keyboard only. If `eslint.config.mjs` does not spread `...mercury()`, lint checks none of the Mercury rules: turn it on first, following "Check your work" in `AGENTS.md`. Every rule with examples: `guardrails/rules.mjs`, or https://mercury-ui-rust.vercel.app/component/guardrails.md

Before editing a file stamped `// @mercury x.y.z`, compare it with `npx shadcn@latest view AustinTByrd/mercury/changelog` and re-add items that are behind.
