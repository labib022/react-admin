# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React + TypeScript admin dashboard template (Adminto) converted from an EJS-based template. The project uses Vite as the build tool and integrates Bootstrap 5 JavaScript functionality with React components.

## Development Commands

```bash
# Start development server (runs on http://localhost:5173 or next available port)
npm run dev

# Build for production
npm run build

# Lint TypeScript/TSX files
npm run lint

# Preview production build
npm run preview
```

## Critical Architecture Patterns

### Hybrid Bootstrap + React Integration

**IMPORTANT**: This codebase uses a unique hybrid approach where Bootstrap's native JavaScript handles most interactive elements instead of React state.

#### Script Loading Order (index.html)
Scripts MUST load in this exact order:
1. `vendor.min.js` - Bootstrap, jQuery, and other vendor libraries
2. `window.config` and `window.defaultConfig` initialization
3. `app.js` - Custom Bootstrap initialization classes (`App` and `ThemeCustomizer`)
4. React application (`main.tsx`)

#### App.tsx Initialization Pattern
```typescript
useEffect(() => {
  // Reinitialize app.js functionality after React mounts
  if (window.App) {
    new window.App().init();
  }
  if (window.ThemeCustomizer) {
    new window.ThemeCustomizer().init();
  }
}, []);
```

This pattern is CRITICAL because:
- `app.js` classes initialize on `DOMContentLoaded` before React renders
- React must re-initialize these classes after mounting to attach event listeners correctly
- Without this, features like sidebar toggle, dark/light mode, and theme customizer won't work

### Component Guidelines

#### DO NOT use React state for:
- Dropdown open/close states → Use Bootstrap's `data-bs-toggle="dropdown"`
- Modal visibility → Use Bootstrap's `data-bs-toggle="modal"` and `data-bs-target`
- Offcanvas panels → Use Bootstrap's `data-bs-toggle="offcanvas"`
- Sidebar collapse → Use Bootstrap's `data-bs-toggle="collapse"`
- Tooltip/Popover state → Use Bootstrap's `data-bs-toggle="tooltip|popover"`

#### DO use React for:
- Conditional rendering based on data
- Form state and validation (except Bootstrap-native validation)
- Data fetching and management
- Language/locale selection state

#### Critical Element IDs and Classes
These elements MUST maintain exact IDs/classes for app.js integration:
- `#header` - Main header/topbar element (for scroll effects)
- `#light-dark-mode` - Theme toggle button
- `#theme-settings-offcanvas` - Theme customizer offcanvas
- `#reset-layout` - Theme reset button
- `.sidenav-toggle-button` - Sidebar toggle buttons (app.js attaches listeners via querySelectorAll)
- `.button-sm-hover` - Sidebar hover toggle button
- `.button-close-fullsidebar` - Sidebar close button

### Layout Architecture

Two main layout wrappers:
1. **VerticalLayout** - Main authenticated layout with Sidebar + Topbar + Footer
2. **AuthLayout** - Simple layout for authentication pages

Both layouts use `<Outlet />` from React Router for nested routes.

### Theme Configuration

Theme is managed through TWO systems (intentionally):

1. **React Context** (`ThemeContext`) - Persists to localStorage, manages React state
2. **app.js Classes** - Manipulates HTML data attributes, handles Bootstrap components

Theme settings stored as HTML data attributes:
- `data-bs-theme` - "light" | "dark"
- `data-menu-color` - "light" | "dark"
- `data-topbar-color` - "light" | "dark"
- `data-sidenav-size` - "default" | "condensed" | "full" | "sm-hover" | "sm-hover-active"
- `data-layout-mode` - "fluid" | "boxed"

### Routing Structure

All routes defined in `src/routes/index.tsx` using lazy loading:
- Dashboard routes at root level
- `/apps/*` - Application pages (Calendar, Chat, Email, etc.)
- `/ui/*` - UI component showcase pages
- `/charts/*` - Chart component pages
- `/forms/*` - Form examples
- `/tables/*` - Table examples
- `/maps/*` - Map integration pages
- `/auth/*` - Authentication pages (Login, Register, etc.)
- `/error/*` - Error pages

Use `PlaceholderPage` component for unimplemented pages.

### Path Aliasing

`@/` resolves to `src/` directory (configured in vite.config.ts):
```typescript
import { Component } from '@/components/common/Component';
```

## Common Gotchas

1. **Sidebar Toggle Not Working**: Ensure `.sidenav-toggle-button` does NOT have React onClick handlers - app.js handles all clicks via event delegation

2. **Dark Mode Not Switching**: Verify `#light-dark-mode` button exists and `ThemeCustomizer.init()` was called in App.tsx useEffect

3. **Theme Customizer Not Opening**: Ensure the offcanvas element has `id="theme-settings-offcanvas"` and all radio inputs use correct `name` attributes:
   - `name="data-bs-theme"` for theme color
   - `name="data-menu-color"` for menu color
   - `name="data-topbar-color"` for topbar color
   - `name="data-sidenav-size"` for sidebar size
   - `name="data-layout-mode"` for layout mode

4. **Header Scroll Effect Not Working**: The header must have `id="header"` for app.js's `initTopbarScroll()` to work

5. **Dropdowns Not Working**: Use `data-bs-toggle="dropdown"` instead of React state - remove any `onClick` handlers that call `setIsOpen()`

## File Organization

```
src/
├── components/
│   ├── layout/          # Layout components (Sidebar, Topbar, Footer)
│   └── common/          # Reusable components
├── pages/               # Page components organized by feature
│   ├── dashboard/
│   ├── apps/
│   ├── ui/
│   ├── charts/
│   ├── forms/
│   ├── tables/
│   ├── maps/
│   ├── auth/
│   └── errors/
├── context/             # React Context providers
├── hooks/               # Custom React hooks
├── data/                # Static data (menu items, mock data)
├── types/               # TypeScript type definitions
└── routes/              # Route configuration

public/
├── css/                 # Precompiled Bootstrap CSS
├── js/
│   ├── vendor.min.js    # Bootstrap + jQuery + plugins
│   └── app.js           # Custom Bootstrap initialization
├── images/              # Static images
└── fonts/               # Icon fonts
```

## Adding New Pages

1. Create component in appropriate `src/pages/` subdirectory
2. Add lazy import in `src/routes/index.tsx`
3. Add `<Route>` definition under correct layout
4. Update menu items in `src/data/menuData.ts` if needed

## Debugging Bootstrap Integration

If Bootstrap components aren't working:

1. Check browser console for errors from `app.js`
2. Verify element has correct `data-bs-*` attributes
3. Ensure element exists in DOM when `App.init()` is called
4. Check that no React handlers are preventing event propagation
5. Verify Bootstrap classes are correctly applied (use DevTools)

## Type Declarations

Global window types are declared in `App.tsx`:
```typescript
declare global {
  interface Window {
    App: any;
    ThemeCustomizer: any;
    config: any;
    defaultConfig: any;
  }
}
```

Add new window properties here as needed.
