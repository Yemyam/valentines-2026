# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A virtual Valentine's Day card for Stephanie. The tone should be cute and lighthearted. This is a single-page React app — there is no backend. The core interaction is an interactive scrapbook with realistic page-flip animations.

## Tech Stack

- React 19 + TypeScript (Vite 7)
- Tailwind CSS v4 for styling (via `@tailwindcss/vite` plugin — no config file needed)
- `react-pageflip` / `page-flip` for the scrapbook page-flip engine

## Commands

- `npm run dev` — start dev server with HMR
- `npm run build` — type-check with `tsc -b` then build with Vite
- `npm run lint` — ESLint across all TS/TSX files
- `npm run preview` — preview production build locally

## Architecture

- `src/main.tsx` — app entry point, renders `<App />` into `#root`
- `src/App.tsx` — root component, pink gradient background, centers the scrapbook
- `src/components/Scrapbook.tsx` — main scrapbook using `HTMLFlipBook` from react-pageflip, manages nav controls
- `src/components/PageContent.tsx` — `forwardRef` wrapper for each page (react-pageflip requires ref forwarding on page children)
- `src/index.css` — just `@import "tailwindcss";`

## Key Patterns

- **react-pageflip requires `forwardRef`**: Every direct child of `<HTMLFlipBook>` must forward a ref to its root DOM element. Use `PageContent` or create new `forwardRef` components for page variants.
- **`showCover={true}`**: The first and last pages are treated as hard covers by the flip engine.

## Style Guidelines

- Prefer Tailwind utility classes over custom CSS.
- Keep the design mobile-friendly since Stephanie will likely open this on her phone.
