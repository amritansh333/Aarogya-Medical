# Implementation Plan

## Foundation

- Preserve MongoDB, models, authentication and admin mutations.
- Extend the existing public design system rather than replacing architecture.
- Create reusable public header, footer, motion and page-shell components.
- Keep demo information explicitly labelled.

## Public pages

1. Redesign the homepage with a premium split hero, trust strip, medicine discovery, pharmacy story, pharmacist, process, location and FAQ.
2. Redesign the medicines catalogue and detail route.
3. Redesign pharmacy, pharmacist, documents, contact, privacy and terms pages.
4. Improve 404, loading and error states.

## Framework and SEO

- Improve Metadata API output and canonical URL handling.
- Extend sitemap and robots rules.
- Add Pharmacy JSON-LD only with accurate values.
- Add dynamic medicine metadata and canonical paths.
- Add an explicit 1200x630 social image.

## Verification

- Run ESLint and TypeScript.
- Run a production build.
- Inspect desktop and mobile breakpoints.
- Test navigation, search, forms, loading and reduced motion.
