# GilaSW Frontend

A modern React frontend application built for Gila Software, featuring a theme switching system, dynamic data fetching, and a fully responsive UI.

---

## Tech Stack

- **React 19** + **TypeScript 6** + **Vite 8**
- **Tailwind CSS 3** — installed for rapid utility-first styling with built-in dark mode support (class strategy)
- **ESLint** + **Prettier** + VS Code integration

---

## Components

- `App.tsx` — Root component with theme integration and layout
- `Header.tsx` — Dynamic logo switching based on active theme
- `ThemeSwitcher.tsx` — Memoized toggle button (dark/light mode)
- `DataFetcher.tsx` — API data fetching with loading and error states

### Context & Hooks

- `ThemeContext.tsx` — Theme provider with `useTheme` custom hook, DOM class sync, and `useCallback`/`useMemo` optimizations

### Type Definitions

- `types.ts` — `Post` interface, `Theme` type, `ThemeContextType`

---

## Key Features

1. Light/Dark theme switching system via Context API
2. Logo swap per theme (Logo1 / Logo2)
3. API integration with JSONPlaceholder
4. Memory leak prevention (`isMounted` pattern in `useEffect`)
5. Component memoization (`React.memo`, `useMemo`, `useCallback`)
6. Responsive grid layout — mobile-first, 1 → 2 → 3 columns
7. Smooth CSS transitions on theme change
8. Full TypeScript strict mode

---

## Getting Started

```bash
npm install
npm run dev
```

---

## Developer

**Rodolfo Olivarria**

- Phone: +1 520 391 4865
- WhatsApp: +52 662 142 4071
- Email: [olivarria.rodolfo@gmail.com](mailto:olivarria.rodolfo@gmail.com)
- Portfolio: [rodolfo-olivarria.vercel.app](https://rodolfo-olivarria.vercel.app/)
