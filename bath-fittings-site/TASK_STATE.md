# Current Objective

Convert the bath fittings showcase into a build-time multi-client template (`demo` default, `luxe` sample) with isolated bundles, client-specific assets, theme overrides, HTML metadata, and missing-image fallbacks.

# Status

**COMPLETED**

# Completed

- [x] Created `src/clients/types.ts` (`ClientConfig`, `Product`) and `src/clients/assets.ts` (`clientAsset`).
- [x] Created `src/vite-env.d.ts` declaring `__CLIENT_ID__`.
- [x] Moved existing Aurelia Baths data into `src/clients/demo/` (`config.ts`, `categories.ts`, `products.ts`).
- [x] Created second client `src/clients/luxe/` ("Luxe Bath Studio", 3 categories, 6 products, distinct hero copy, theme palette, about sections, and contact details).
- [x] Created `public/clients/demo/{products,categories,about}` and `public/clients/luxe/{products,categories,about}`, migrating `basin.jpg` into `public/clients/demo/products/basin.jpg`.
- [x] Configured build-time selection in `vite.config.ts` (`@client` alias, `__CLIENT_ID__`, and `prune-other-clients` `closeBundle` plugin) and `tsconfig.app.json`.
- [x] Converted `src/config/site.ts`, `src/data/products.ts`, and `src/data/categories.ts` into thin `@client/*` re-exports; updated `src/data/defineProduct.ts` to resolve bare filenames via `clientAsset('products/...')`.
- [x] Kept stage timings in `src/config/heroChoreography.ts` while sourcing stage titles/text from `siteConfig.hero.stages`.
- [x] Added `src/components/ImageWithFallback.tsx` and replaced hardcoded client strings/assets in `Navbar.tsx`, `Footer.tsx`, `Home.tsx`, `About.tsx`, `Contact.tsx`, `ProductCard.tsx`, and `ProductDetails.tsx`.
- [x] Applied `siteConfig.theme` CSS custom properties before `createRoot` in `src/main.tsx`.
- [x] Parameterized `index.html` metadata and added `.env` (demo) and `.env.luxe` (luxe).
- [x] Updated `PROJECT_CONTEXT.md` and `TASK_STATE.md`.

# Rules Reminder

- **Never import from another client's folder** — always use `@/config/site`, `@/data/products`, `@/data/categories`, or `@client/*` inside shims/helpers.

# Verification

- Verified `tsc -b` / `npx tsc --noEmit` passes with zero errors.
- Verified `npm run build` (demo) and `npm run build -- --mode luxe` succeed cleanly, and `dist/` for `--mode luxe` contains zero `demo` product data and no `dist/clients/demo` directory.
