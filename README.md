# Al Karim Printers

Business management software for Al Karim Printers, built on Next.js (App Router) with i18n, a typed data layer and strict linting.

## Stack

- Next.js 16 (App Router, `proxy.ts`), React 19, TypeScript 6
- Tailwind CSS 4, shadcn/ui, Radix, lucide-react
- TanStack Query + axios (auth/error interceptors), Zustand, nuqs
- react-hook-form + zod
- next-intl (en, bn, fr)
- Husky + lint-staged, Prettier, ESLint 9

## Getting started

Requires Node >= 20.9 and pnpm >= 10.

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Scripts

| Script           | Description                    |
| ---------------- | ------------------------------ |
| `pnpm dev`       | Start the dev server           |
| `pnpm build`     | Production build               |
| `pnpm start`     | Serve the production build     |
| `pnpm lint`      | Run ESLint                     |
| `pnpm typecheck` | Generate Next types, run `tsc` |
| `pnpm format`    | Format the repo with Prettier  |

## Structure

- `app/[locale]/` — routes, grouped as `(auth)`, `(dashboard)`, `(marketing)`
- `src/features/` — per-feature components, hooks, schemas, services, types
- `src/components/` — shared `ui`, `layout`, `forms`, `feedback`
- `src/lib/`, `src/providers/`, `src/store/`, `src/i18n/` — shared infrastructure
- `messages/` — translation files
- `tests/` — unit and e2e placeholders

## Notes

ESLint is held at v9 (`eslint-plugin-import` does not yet support v10) and TypeScript at 6.x
(typescript-eslint requires `<6.1`). Revisit when those ecosystems catch up.
