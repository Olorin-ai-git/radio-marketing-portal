# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start          # Start development server (localhost:3000)
npm run build      # Build for production
npm test           # Run Jest tests
npm run lint       # Run ESLint on src/**/*.{ts,tsx}
```

## Architecture

This is a React 18 marketing website for "Olorin Radio" (AI-powered radio station management). Built with Create React App, TypeScript, and Tailwind CSS.

### Key Technologies
- **React 18** with TypeScript (strict mode)
- **Tailwind CSS** for styling with custom glass-morphism components
- **i18next** for internationalization (English/Hebrew with RTL support)
- **React Router v6** for client-side routing
- **Firebase** for hosting and analytics
- **EmailJS** for contact form submissions

### Project Structure
```
src/
├── components/layout/   # Header, Footer
├── pages/               # Route components (HomePage, FeaturesPage, etc.)
├── i18n/locales/        # en.json, he.json translation files
├── styles/index.css     # Tailwind config + custom glass components
└── config/firebase.ts   # Firebase initialization
```

### TypeScript Path Aliases
Configured in tsconfig.json:
- `@/*` → `src/*`
- `@components/*` → `src/components/*`
- `@pages/*` → `src/pages/*`
- `@i18n/*` → `src/i18n/*`

### Styling System
Custom Tailwind classes defined in `src/styles/index.css`:
- `.glass-card` / `.glass-card-hover` - Frosted glass card effect
- `.glass-button` / `.glass-button-primary` - Button variants
- `.glass-input` - Form input styling
- `.text-gradient` - Primary color gradient text

Color palette uses `primary-*` (red brand colors) and `dark-*` (dark theme grays).

Custom animations: `animate-fade-in`, `animate-slide-up`, `animate-scale-in`, `animate-float`, `animate-pulse-glow`

### Internationalization
- Translations in `src/i18n/locales/{en,he}.json`
- Hebrew triggers RTL layout via `dir` attribute
- Language persisted to localStorage
- Use `useTranslation()` hook and `t('key')` for translated strings

### Firebase
- Project ID: `israeli-radio-475c9`
- Hosting configured with SPA rewrites (all routes → index.html)
- Deploy: `firebase deploy`
