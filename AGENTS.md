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

# Roles and permissions (RBAC)

The dashboard is role-based. The UI gates on **permissions**, never on role names.

- Roles live in `src/lib/rbac/roles.ts`, the permission catalog in `src/lib/rbac/permissions.ts`, and the role-to-permissions map (`ROLE_PERMISSIONS`) in `src/lib/rbac/policy.ts`. That map is the single source of truth.
- **Never write `user.role === "admin"`** (or similar) in components. Check a permission instead.
- Gating tools:
  - Parts of a page: `<Can permission={PERMISSIONS.X}>` (`@/features/rbac/components/Can`), or `useCan()` in client logic.
  - Whole pages: wrap the page in `<PermissionGuard permission={PERMISSIONS.X}>` (Server Component).
  - Navigation: give each item in `src/components/layout/dashboard-nav.ts` a `permission`; the sidebar hides items the role can't use.
- New feature checklist: add its permissions to the catalog, grant them in `ROLE_PERMISSIONS`, gate the nav item, the page and any sensitive controls, and add a label under `dashboard.roles` if you add a role (all locales).
- The session comes from the access-token cookie (`getSession()` on the server, `useSession()` in client components). The token is decoded, not verified, so this is **UX only**. The API must enforce the same permissions.
- Design phase: `AUTH_ENFORCED` in `src/lib/constants.ts` is `false`, so the dashboard is open and signed-out visitors get a preview user. Pick its role with `DEV_MOCK_ROLE=admin|moderator|staff` in `.env.local` (default `admin`). Set `AUTH_ENFORCED = true` once the backend exists to require login.
