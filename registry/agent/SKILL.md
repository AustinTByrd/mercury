---
name: mercury
description: Use Mercury system foundations and conventions in this project. Trigger when building UI, adding shadcn components, working with surfaces/elevation, or deciding between official shadcn and Mercury items.
---

# Mercury

The reach-for table and the prohibitions are in `AGENTS.md` (the Mercury agent pack) and at https://mercury-ui-rust.vercel.app/llms.txt. Read that index before writing UI.

```bash
npx shadcn@latest create -n my-app -t next https://mercury-ui-rust.vercel.app/r/starter.json
npx shadcn@latest add https://mercury-ui-rust.vercel.app/r/setup.json --overwrite
npx shadcn@latest add @mercury/<item>
```

Bare names like `button` mean official shadcn. Mercury items use `@mercury/<item>`.

Before editing a file stamped `// @mercury x.y.z`, compare it with `npx shadcn@latest view AustinTByrd/mercury/changelog` and re-add items that are behind.
