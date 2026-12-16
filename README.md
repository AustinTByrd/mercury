# Mercury

Personal shadcn registry for agentic coding. Built on Base UI. Install the source into every new app.

```bash
npx shadcn@latest create -n my-app -t next https://mercury-ui-rust.vercel.app/r/starter.json
# existing app:
npx shadcn@latest add https://mercury-ui-rust.vercel.app/r/setup.json --overwrite
```

Or copy the install prompt from any docs page (Make them yours). The agent index is [llms.txt](https://mercury-ui-rust.vercel.app/llms.txt).

- GitHub registry: `AustinTByrd/mercury/<item>`
- Hosted namespace: `@mercury/<item>` via https://mercury-ui-rust.vercel.app
- Docs: https://mercury-ui-rust.vercel.app

## Local

```bash
pnpm install
pnpm registry:validate
pnpm registry:build
pnpm dev
```

## Portability

Items install with their tokens via `cssVars` (see `theme`, `motion`, `elevated`). Consumers keep their own palette; Mercury extensions like `bg-hover` derive from the host `--foreground`. Do not rely on this repo’s `app/globals.css` for installed components.

Search before writing UI: `npx shadcn@latest search AustinTByrd/mercury`.
