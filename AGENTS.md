<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# UI components: shadcn first

Theming is token-based (see `app/globals.css`). shadcn components read those tokens, so colors, radius and dark mode work automatically. Follow this order whenever a feature needs UI:

1. **Check what is installed** in `src/components/ui/`. If a suitable component exists, use it.
2. **If it is not installed, add it from shadcn** before writing anything custom: `pnpm exec shadcn add <component>` (e.g. `input`, `card`, `dialog`, `table`, `form`, `select`). Use `--dry-run` to preview.
3. **Compose, don't reinvent.** Build larger pieces (forms, tables, dashboards) from shadcn primitives. Only write a custom component when no shadcn component or composition fits.
4. **Never hard-code colors** (no hex, rgb, or raw palette utilities like `bg-green-500`). Use semantic utilities such as `bg-background`, `text-foreground`, `bg-primary`, `text-muted-foreground`, `border-border`. Do not use the raw `--color-brand-*` primitives in components.
5. **Do not hand-edit** generated files in `src/components/ui/` for one-off styling. Pass `className` or change the tokens in `app/globals.css` instead.
6. Icons come from `lucide-react`. Merge classes with `cn()` from `@/lib/utils`.

Before finishing a feature, `pnpm lint`, `pnpm typecheck` and `pnpm build` must pass.
