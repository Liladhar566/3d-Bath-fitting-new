# Project Overview

- **Name**: bath-fittings-site
- **Purpose**: A multi-client 3D-enabled product showcase template for bath fittings. One shared codebase with per-client folders (`src/clients/<client>/` and `public/clients/<client>/`), selected at build/dev time via Vite `--mode <client>` so each production build contains **only** the active client's data, theme, metadata, and static assets.
- **Target Users**: Customers/buyers browsing bath fitting products; B2B or retail clients re-skinned per deployment.
- **Current Stage**: Multi-client template with scroll-choreographed 3D hero, dynamic product catalog, Google Forms enquiry integration, and client-scoped builds (`demo` default, `luxe` sample).

# Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | React (via Vite) | React 19.2.x, Vite 8.3.x |
| Language | TypeScript (strict mode) | ~6.0.2 |
| Styling | Tailwind CSS v4 | 4.3.x (via `@tailwindcss/postcss`) |
| CSS Processing | PostCSS + Autoprefixer | postcss 8.x, autoprefixer 10.x |
| Routing | react-router-dom | 7.18.x |
| Animation | framer-motion | 13.4.x |
| 3D Rendering | three + @react-three/fiber + @react-three/drei | three 0.186.x, R3F 9.8.x, drei 10.7.x |
| Icons | lucide-react | 1.48.x |
| Linting | oxlint | 1.81.x |
| Enquiry Submission | Google Forms POST (`no-cors`) | Configured per client |

# Multi-Client System

Each client lives in its own isolated folder and is selected at **build time** via Vite `--mode <client>` (with `development` and `production` defaulting to `demo`):

- **`src/clients/types.ts`** — Shared `ClientConfig` and `Product` interfaces.
- **`src/clients/assets.ts`** — `clientAsset(path)` helper returning `/clients/${__CLIENT_ID__}/${path}`.
- **`src/clients/<client>/config.ts`** — Client brand, logo, optional theme overrides, hero text & stage captions, about page sections, contact info/hours/map, currency, social links, and Google Form enquiry IDs (`satisfies ClientConfig`).
- **`src/clients/<client>/categories.ts`** — Client categories (`{ name, slug, image? }[]`, starting with `"All"`) and `CategoryName` union.
- **`src/clients/<client>/products.ts`** — Client catalog built with `defineProduct<CategoryName>(...)`.
- **`public/clients/<client>/`** — Client-specific static assets (`products/`, `categories/`, `about/`). Shared assets (`models/hero.glb`, `favicon.svg`, `icons.svg`) remain in `public/`.
- **`.env` / `.env.<client>`** — HTML metadata (`VITE_SITE_TITLE`, `VITE_SITE_DESCRIPTION`, `VITE_ROBOTS`) injected into `index.html`.
- **Bundle isolation (`vite.config.ts`)**:
  - `@client` alias resolves directly to `./src/clients/<client>` (no `import.meta.glob` or cross-client dynamic imports).
  - `__CLIENT_ID__` compile-time define (typed in `src/vite-env.d.ts`).
  - `prune-other-clients` (`apply: 'build'`, `closeBundle`) deletes every folder inside `dist/clients/` except the active client's.
- **Re-export shims**: `src/config/site.ts`, `src/data/products.ts`, and `src/data/categories.ts` re-export from `@client/*` so shared components/services require zero client awareness.

### How to Add a New Client (e.g. `acme`)

1. Create `src/clients/acme/` with `categories.ts`, `config.ts` (`satisfies ClientConfig`), and `products.ts` (using `defineProduct<CategoryName>`).
2. Create `public/clients/acme/` with `products/`, `categories/`, and `about/` subfolders and place client images there (use bare filenames in config/products).
3. Create `.env.acme` with `VITE_SITE_TITLE`, `VITE_SITE_DESCRIPTION`, and `VITE_ROBOTS`.
4. Develop or build with:
   - `npm run dev -- --mode acme`
   - `npm run build -- --mode acme`

# Project Structure

```
bath-fittings-site/
├── .env                       # Default (demo) HTML metadata env vars
├── .env.luxe                  # Luxe client HTML metadata env vars
├── index.html                 # HTML entry using %VITE_SITE_TITLE%, %VITE_SITE_DESCRIPTION%, %VITE_ROBOTS%
├── vite.config.ts             # @client alias, __CLIENT_ID__, closeBundle asset pruner
├── tsconfig.app.json          # App TS config: strict mode, @client/* -> ./src/clients/demo/*
├── public/
│   ├── models/hero.glb        # Shared 3D hero model
│   └── clients/
│       ├── demo/{products,categories,about}/
│       └── luxe/{products,categories,about}/
└── src/
    ├── main.tsx               # Applies siteConfig.theme CSS vars before createRoot
    ├── vite-env.d.ts          # Declares __CLIENT_ID__
    ├── clients/
    │   ├── types.ts           # ClientConfig & Product interfaces
    │   ├── assets.ts          # clientAsset(path)
    │   ├── demo/              # Default client (Aurelia Baths)
    │   └── luxe/              # Second client (Luxe Bath Studio)
    ├── components/            # Shared UI & 3D components (use ImageWithFallback for missing assets)
    ├── config/                # Thin siteConfig re-export + heroChoreography.ts + heroLayout.ts
    ├── data/                  # Thin products/categories re-exports + defineProduct.ts
    ├── pages/                 # Home, Products, ProductDetails, About, Contact
    └── services/              # productService.ts, enquiryService.ts
```

# Important Rules / Constraints

- **NEVER import from another client's folder** (e.g., never import `@/clients/demo/...` or `@/clients/luxe/...` from app code or another client). Always import shared modules via `@/config/site`, `@/data/products`, `@/data/categories`, or `@client/*` (inside shims/helpers).
- **Do not use `import.meta.glob` or dynamic imports across `src/clients/*`** — every build must tree-shake and bundle only the active client.
- **Keep `vite.config.ts` and `tsconfig.app.json` aliases synced**.
- **Do not create additional `<Canvas>` instances** — `ThreeDViewer` is the single Canvas owner.
- **Use `import type`** for type-only imports (enforced by `verbatimModuleSyntax`).
- **Tailwind CSS v4** — configure via CSS tokens in `src/index.css` and `siteConfig.theme` overrides in `src/main.tsx`.

# Deployment / Commands

- `npm run dev` — Start Vite dev server for `demo`
- `npm run dev -- --mode luxe` — Start Vite dev server for `luxe`
- `npm run build` — Type-check and build `demo` into `dist/`
- `npm run build -- --mode luxe` — Type-check and build `luxe` into `dist/`
- `npm run lint` — Run oxlint
