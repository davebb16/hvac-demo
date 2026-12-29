# CLAUDE.md – Project Guidelines

Read this fully at the start of every session.
You are working in the **Aether Comfort** site (HVAC company, Kansas City / Olathe metro) — a React + Vite + TypeScript project. Follow these rules strictly.

## Stack & Tools
- React 19+ (hooks only)
- Vite 8+ for dev/build
- TypeScript 7 (strict, no `any`)
  - TS 7 removed `baseUrl` — path aliases use `paths` alone (relative to each tsconfig)
- Tailwind CSS v4 (utility-first + `cn` from `@/lib/utils`)
  - Tailwind is loaded via `@tailwindcss/vite` plugin (not PostCSS)
  - `tailwind.config.ts` at project root, referenced from `App.css` via `@config`
  - Animation support via `tailwindcss-animate` + `tw-animate-css`
- **shadcn/ui is the foundation for all UI**:
  - Style: New York, base color: Neutral, icons: Lucide (see `components.json`)
  - Base every component on shadcn primitives (Button, Card, Input, Dialog, etc.)
  - Add missing shadcn components via CLI: `npx shadcn@latest add [component]`
  - Extend with `cva` for variants when needed
  - Reuse existing custom components from `/src/components/` if they fit
  - shadcn primitives in `/src/components/ui/` may be edited when default styles conflict with the brand
- **Icons**: Lucide (`lucide-react`)
- Routing: TanStack Router (file-based in `/src/routes/`)
  - Pages/layouts in `/src/routes/`
  - Use `<Link />` for internal routes, `<a href>` for external URLs
  - Use `useNavigate`, `<Outlet />`
  - Route tree auto-generates via `@tanstack/router-plugin` — don't edit `routeTree.gen.ts`
  - The route tree is regenerated whenever Vite runs (dev or build). After adding or renaming a route file, run the dev server once (or `npx vite build`) before `tsc` so the types are current
- Data: TanStack Query for all fetching, caching, mutations
  - Prefer `useQuery` / `useMutation` / `useSuspenseQuery`
  - Co-locate queries in hooks or components
  - `queryClient` is available in route loaders via router context

## Brand & Design System
<!-- Fill this section in once branding is established -->
- **Primary brand colors**: (define as CSS vars in `App.css` `:root`, map in `@theme inline`)
  <!-- Example:
  - Brand Blue: `#3b82f6` → `bg-brand`, `text-brand`, `border-brand`
  - Dark: `#0f172a` → `bg-dark`, `text-dark`, `border-dark`
  -->
- **Button patterns**:
  <!-- Example:
  - Primary CTA: `bg-brand text-white font-semibold hover:bg-brand/90`
  - Secondary CTA: `bg-dark text-white border border-white/20 hover:bg-dark/80`
  -->
- **Section max-width**: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` (also available as `.section-container` utility class in `App.css`)
- **Responsive breakpoints**: Mobile-first. `md:` for desktop nav visibility, `lg:` for layout shifts
- **CSS utility classes** (defined in `App.css` `@layer components`):
  - `.section-container` — standard centered page-width container
  - `.section-padding` — vertical rhythm for full-width sections
  - `.eyebrow` — small gold uppercase label above headings
  - `.navy-surface` — dark navy background with gold glow (heroes, CTA bands)

## Project Structure
```
/src
  /assets/images/       → Image & media assets (import as modules, not URL strings)
  /components/          → Custom composed components (Navbar, HeroSection, Footer, etc.)
  /components/ui/       → shadcn primitives (editable when brand requires it)
  /routes/              → TanStack Router file-based routes
  /hooks/               → Custom hooks (queries, utils)
  /lib/                 → Utilities (utils.ts with `cn` helper)
  /types/               → Shared TypeScript types
  App.css               → Single CSS entry point (Tailwind, theme vars, base styles)
  main.tsx              → App entry point (imports App.css, sets up Router + QueryClient)
  routeTree.gen.ts      → AUTO-GENERATED — never edit
```
- Aliases: `@/*` → `./src/*`
- `App.css` is the sole CSS entry point imported in `main.tsx` (there is no `index.css`)

## Existing Components

### Custom (`/src/components/`)
| Component | Purpose |
|---|---|
| `layout/site-header` | Sticky header: urgency strip, nav, click-to-call, Book Online, mobile Sheet menu |
| `layout/mobile-call-bar` | Fixed bottom Call Now + Book Online bar (below `md`) |
| `layout/site-footer` | Contact, hours, service + area links, licence |
| `layout/logo` | `Logo` + `LogoMark` SVG |
| `home/*` | Homepage-only sections: `HomeHero`, `TrustBar`, `ServicesSection`, `WhyChooseUs`, `ReviewsSection` |
| `shared/lead-form` | 3-field lead form (+ optional details), validation, success state |
| `shared/page-hero` | Subpage hero with breadcrumbs, CTAs and optional aside (form) |
| `shared/hero-backdrop` | Darkened hero photo slot (grid pattern until a real photo is supplied) |
| `shared/cta-buttons` | `CallButton`, `BookButton`, `PhoneLink` |
| `shared/services-grid` | Service cards linking to service pages |
| `shared/guarantees` | Guarantee list (`GuaranteeGrid`) for dark sections |
| `shared/financing-club` | Financing + Comfort Club side-by-side offer |
| `shared/areas-section` | City link grid |
| `shared/final-cta` | Closing call/book band |
| `shared/faq-list` | Accordion + FAQPage JSON-LD |
| `shared/review-card`, `rating-summary`, `star-rating` | Review display |
| `shared/section-heading`, `json-ld` | Helpers |

### shadcn Primitives (`/src/components/ui/`)
`button` · `card` · `input` · `label` · `select` · `textarea` · `accordion` · `badge` · `sheet` · `separator`

## Image Assets (`/src/assets/images/`)
None yet. Needed: hero technician + branded van photo (`HeroBackdrop`), team photos (`/about`). Real photography only, no generic stock. WebP, compressed.
- Import images as ES modules: `import img from "@/assets/images/file.webp"`

## Routes (`/src/routes/`)
| Route file | Path | Purpose |
|---|---|---|
| `__root.tsx` | (layout) | Header, footer, mobile call bar, LocalBusiness JSON-LD, 404 |
| `index.tsx` | `/` | Homepage |
| `services/index.tsx` | `/services` | All services |
| `services/$slug.tsx` | `/services/:slug` | Service page (signs, includes, reviews, FAQs, form) |
| `service-areas/index.tsx` | `/service-areas` | All cities |
| `service-areas/$slug.tsx` | `/service-areas/:slug` | City page (e.g. `olathe-ks`) |
| `financing.tsx` | `/financing` | Financing + Comfort Club (`#comfort-club`) |
| `about.tsx` | `/about` | Story, stats, team |
| `reviews.tsx` | `/reviews` | Rating breakdown + all reviews |
| `contact.tsx` | `/contact` | Booking form (Book Online target) + contact info |

## Commands
- `npm run dev` — dev server at http://localhost:5173
- `npm run build` — `tsc -b && vite build` (run after every change)
- `npm run lint` — oxlint
- `npm run preview` — preview the production build

## Rules
- Always TypeScript + responsive + accessible (ARIA where needed)
- No inline styles, no `!important`, no raw div/button soup
- Use `cn` for class merging
- Handle loading/error states properly (especially with TanStack Query)
- External links use `<a href>`, internal links use TanStack Router `<Link to>`
- Always run `npm run build` after changes to verify TypeScript + Vite pass
- For new pages from images/screenshots/designs:
  1. Analyze attached image for design, content, and structure
  2. Describe layout & map to shadcn + existing/custom components
  3. Add missing/needed shadcn components via CLI: `npx shadcn@latest add [component]`

When in doubt, ask for clarification.
Update this file as conventions, component listings, and structures evolve.
