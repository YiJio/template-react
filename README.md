# PROJECT NAME
(more shield badges here for completion of projects for the most part)

PREVIEW: [link]()

## Overview

## Pick Up Where You Left Off

```bash
npm install
npm run dev      # http://localhost:5173
```

* **Status:**
* **Next steps:**
* **Known problems:**
* **Env values live in:** (password manager / Vercel dashboard / ...)

## Utilization
(mostly explaining the package.json as well)

* Framework: React 19 + Vite (JavaScript)
* Notable libraries used
  * React Router 8 - routing
  * React Icons - explain here
  * ...
* Services
  * ? - authentication
  * ? - storage
  * ? - database
  * ...
* Deployment:

Needs Node 22.22 or newer.

## Scripts

| Command | Does |
| ------- | ---- |
| `npm run dev` | Development server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm run lint` | ESLint |

## Data: Services

Pages never call Firebase, Supabase or `fetch` directly. They import from `@/services`, and one line in `src/services/index.js` picks the source:

| Provider | Use it when | Setup |
| -------- | ----------- | ----- |
| `mock` (default) | Building UI, no backend yet | None. Fake auth: never deploy it |
| `rest` | You have template-node or template-nest | `VITE_API_URL` |
| `firebase` | No private backend | `VITE_FIREBASE_*`, publish `firestore.rules` |
| `supabase` | No private backend | `VITE_SUPABASE_*`, run `items.sql` |

Every provider exports `authService` and `itemsService` with the same functions. `lib/` only sets clients up; the functions live in `services/`.

Without a backend, Firebase rules or Supabase row level security are the only thing protecting data. Redirects in the app just hide pages.

Only `mock` has been run. Try sign-up and each CRUD action once after switching provider.

## Environment Variables

All options are listed, commented out, in `.env`. `VITE_*` values are visible in the browser, so never put a secret behind that prefix.

## Project Structure

```text
src/
├── main.jsx             # entry, imports index.css
├── App.jsx              # router and providers
├── routes/
│   └── _name/           # one folder per route group (_auth, _dashboard, _settings, _home)
│       ├── index.js     # barrel: layout, components, pages
│       ├── layout.jsx
│       ├── pages/       # main.jsx → NamePage, signin.jsx → NameSignInPage
│       ├── tabs/        # tab "pages" without their own path
│       ├── components/  # used by this route ONLY
│       └── styles/      # overrides for this route
├── services/            # data: index.js + mock/, rest/, firebase/, supabase/
├── lib/                 # client setup: firebase, supabase, gemini
├── components/          # shared: primitives/button/, templates/not-found/
├── contexts/            # *.context.jsx
├── providers/
├── stores/              # Zustand (*.store.js)
├── atoms/               # Jotai (*.atom.js)
├── hooks/               # use-*.js
├── constants/
├── styles/              # root, theme, fonts, default, overrides, quick
├── types/
└── utils/               # *.util.js
```

## Conventions

* Files and folders: lowercase kebab-case with a role suffix: `color.util.js`, `user.store.js`, `items.rest.js`, `use-items.js`
* Route group folders: `_auth`, `_dashboard`
* Components: `PascalCase`; layouts `NameLayout`, pages `NamePage` / `NameChildPage`, tabs `NameChildTab`
* Functions and variables: `camelCase`
* Utilities are exported as one object: `DateUtil.isDateToday()`
* Each component gets its own folder with a `styles.css`
* Files containing JSX end in `.jsx`
* CSS: BEM; `h-` prefix for helpers; CSS variable tokens; themes via `[data-theme]`
* `@/` means `src/`

---

# Template Guide
_Delete this section once the project is set up._

## New Project Setup

1. Edit `package.json` **before** installing.
2. Pick a service provider and remove what you don't need.
3. `npm install`, then `npm run dev`.
4. In `.gitignore`, uncomment `.env*` **before the first commit**, then check that `git check-ignore .env` prints `.env`. If you kept the template's git history, `.env` is already tracked: run `git rm --cached .env`.
5. After the first push to GitHub, add a LICENSE and `git pull`.

## Trimming Checklist

- [ ] Unused `services/` folders
- [ ] `lib/firebase.js` + `firebase`, `lib/supabase.js` + `@supabase/supabase-js`, `lib/gemini.js` + `@google/genai`
- [ ] `stores/` + `zustand`, `atoms/` + `jotai`, `contexts/` you don't use, `providers/`
- [ ] `date-fns` + `utils/date.util.js`, `chroma-js` + `utils/color.util.js`
- [ ] `lodash`, `react-icons`, unused utils
- [ ] `tailwindcss` + `@tailwindcss/vite` if unused (to use it, uncomment the lines in `vite.config.js` and `index.css`)
- [ ] `vercel.json` (keep it for Vercel: it makes deep links work)
- [ ] `notes.txt`

Fill out `fonts.css`, `root.css` and `theme.css`; the colors are `0` placeholders.

## Changelog
See [CHANGELOG.md](CHANGELOG.md).
