# BankBondhu 2.0 — Banking Awareness & Customer Engagement

A complete educational website for Bangladesh, reconstructed from the supplied BankBondhu README and the five requested updates. The original source archive was not supplied. This is a replacement implementation, not an in-place patch to the original files. `ORIGINAL_README.md` preserves the input specification.

## Run locally (Windows, macOS, Linux)

Prerequisite: Node.js 22.12+ and npm. Extract the ZIP and open a terminal in the `bankbondhu` folder. Run:

```sh
npm ci
npm run dev
```

Open the URL Vite prints (normally http://localhost:5173) in a browser. If that port is occupied, Vite automatically selects another. The app uses locally installed npm packages but needs no API keys or backend; official provider links require internet access. Stop the server with Ctrl+C.

```sh
npm test
npm run build
npm run preview
```

The production preview is normally at http://localhost:4173. Do not double-click index.html: ES modules and path-based routes require a web server.

## What changed

| Feedback | Implementation |
| --- | --- |
| Website as communication channel | New responsive homepage, fictional bank profiles, campaign/ad placements and clear navigation |
| Personal investment | Goal planner, DPS/FDR calculators, savings and investment-risk education |
| Banking awareness | Six service guides, ten lessons with BDT examples, quizzes, local learning progress |
| Better access to existing products | Searchable fictional catalog with twelve schemes, combined filters, three-product comparison and provider links |
| Virtual assistant and personalization | Site-wide rule-based assistant, suggested prompts, free-text questions and goal-aware fallback, educational savings plan |

## Routes

- `/` Home and demo bank campaigns
- `/services` Banking service guides, with direct links to each service
- `/invest` Goal planner and calculators; `/invest?type=FDR` selects FDR
- `/mobile` bKash, Nagad, Rocket and mobile financial service safety
- `/banks` Fictional bank and deposit catalog
- `/compare` Side-by-side comparison (up to three schemes)
- `/learn` Learning centre; `/learn?lesson=dps` opens a lesson
- `/about` Purpose, privacy and official information sources
- Unknown paths display the 404 page.

## Technical decisions

The app uses Vite for development and production builds, with React/TypeScript for the site-wide scrolling Aurora background and a shadcn-compatible UI component structure. Tailwind utilities are compiled from `src/styles/tailwind.css`; its preflight reset is disabled so the existing site styles remain unchanged. The rest of the site continues to use native JavaScript templates and CSS. No API keys or backend services are required. The original exact sample bank identities, lesson wording and design could not be recovered from the README, so replacement fictional content and a new visual design are supplied. No specific real bank or branding was provided; campaign spaces and bank profiles are explicitly demo content. The source structure separates pages, components, data, styles and utilities.

## Editing

- `src/data/catalog.js`: bank profiles, schemes, provider links, lessons, campaigns and service guides. Each scheme and lesson has a unique ID. All rates and minimum deposits are fictional.
- `src/utils/assistant.js`: local intent rules and educational replies; no external AI model or account access.
- `src/pages/pages.js`: page templates; `src/components/`: shared UI, layout and chat.
- `src/utils/finance.js`: calculator and goal planner logic; `src/styles/index.css`: visual design and responsive layout.
- `src/main.js`: route navigation, event handling, comparison and progress state; it keeps the site-wide Aurora layer mounted across route changes and cleans up the React roots.
- `src/components/ui/` and `src/lib/utils.ts`: shadcn-compatible component and class utility paths; `components.json` contains the CLI configuration. Add shadcn components with `npx shadcn@latest add <component>`.
- `src/styles/tailwind.css`: Tailwind directives and design tokens; `src/styles/aurora-site.css`: scrolling full-site background layer; `src/components/ui/aurora-background.tsx`: reusable Aurora background.

## Financial assumptions & privacy

DPS uses monthly compounding and optional start/end-of-month contributions. FDR supports simple interest and annual, quarterly or monthly compounding. All values in BDT, no intermediate rounding; displayed values rounded to nearest taka. Inputs: principal or installment ৳1–100,000,000, nominal annual rate 0–30%, 1–360 whole months. Taxes, fees, penalties, missed payments and variable rates are excluded. A goal planner divides the target by months and rounds up, assuming zero return. It is educational, not individual financial advice. Market investments may lose value.

No account opening, live bank rates, transactions, wallet integration, bank APIs, authentication, or data collection are implemented. No external AI API. Chat, calculator settings, comparison and goal preferences are kept in memory for the current tab; quiz completion is stored in browser localStorage and can be reset. The assistant detects some obvious sensitive input, but never enter credentials or account details. Before real-world deployment, obtain bank-approved content, security/privacy review and validated product information.

## Validation and hosting

`npm test` runs automated tests for calculators, validation, data IDs, filters, comparison limits, assistant rules and page-template rendering. `npm run typecheck` checks the TypeScript components and `npm run build` creates the production site in `dist/`. Serve `dist/` at a domain root with a single-page application fallback to `/index.html` for non-file routes.

## Reference links

- Bangladesh Bank payment systems: https://www.bb.org.bd/en/index.php/financialsystems/paysystems
- Bangladesh Bank financial literacy: https://finlit.bb.org.bd
- bKash official: https://www.bkash.com/en
- Nagad official: https://www.nagad.com.bd/en/
- Rocket official: https://www.dutchbanglabank.com/rocket/rocket.html
- Upay official: https://www.upaybd.com/
- TAP official: https://tapbd.com/
- SureCash official: https://surecash.net/
- Compound interest: https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest

Verify current product features, fees, limits, rates and eligibility directly with providers. The website is a prototype and not affiliated with any of the named providers.
