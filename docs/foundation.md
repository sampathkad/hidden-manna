# Phase 1 foundation

This phase supplies the application shell only. The home route and six navigation destinations are explicit placeholders, not finished pages.

## Local development

Use Node.js 22 or later and pnpm 11.19.0 (pinned in package.json).

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

The build downloads Inter and Playfair Display through next/font and then serves them locally. A network connection to Google Fonts is required for the initial build.

## Shared system

- `src/app/globals.css`: Tailwind theme tokens, responsive spacing, color, typography, shared layout, focus and reduced-motion rules.
- `src/lib/navigation.ts`: single source for seven labels and destinations.
- `src/components`: container, header, mobile disclosure, footer, and placeholder page shell.
- `src/app/[slug]/page.tsx`: statically generated placeholders; unknown destinations return 404.
- Fonts: Playfair Display 400/500 for display and Inter for body/interface text.
- Palette: navy #101c2a, charcoal #0b1119, ivory #f3eee4, muted #b6bbc2, gold #c8aa70.
- Mobile menu remains in document flow. Tab follows normal document order; Escape closes the menu and restores focus to its trigger. Hidden navigation links are removed from the tab order. Desktop navigation begins at 80rem to avoid crowded labels.

## Review and later inputs

William should review the palette, typography, spacing, wordmark treatment, navigation labels, and `/lyrics-scripture` and `/press` paths before the next phase. The typographic wordmark is not a final logo. Approved content, artwork, music information, platform links, store details, biography, and contact details remain outstanding. No such facts are supplied by this foundation.

Search indexing is disabled in layout metadata while placeholder pages remain. Revisit this setting at launch. No analytics, commerce, external streaming links, or contact form has been added.

The original README and .gitignore are preserved unchanged. No deployment or Phase 2 work is included.

## Verification

- Production build: passed on Next.js 16.3.7; all seven navigation destinations generated.
- ESLint and TypeScript: passed with no warnings/errors; package peer checks passed.
- Production server: started successfully and served the site locally.
- Browser: reviewed at desktop 1440px and mobile 390px; additional reflow checks at 320, 768, and 1280px found no horizontal overflow.
- All seven navigation links resolved to their expected headings. Mobile route selection closed the menu.
- Keyboard: skip link moved focus to main; menu opened with Enter; Tab reached the first link; Escape closed it and returned focus to the trigger.
- Browser console: no warnings/errors observed in these checks. Server output showed no runtime errors.
- These are focused foundation checks, not a full WCAG certification or cross-browser audit.

Tooling note: TypeScript 6.0.3 and ESLint 9.39.5 are pinned to satisfy the current Next.js lint dependency peer ranges. ESLint 9 is publisher-deprecated; revisit once the plugins support ESLint 10. ESLint is development-only. Next.js, React, and Tailwind are stable releases. pnpm records explicit release-age exceptions for the requested current Next.js patch and permits the native lint resolver's install script.
