# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview
A sandbox of small, standalone static web pages (plain HTML/CSS/JS, no framework). Each top-level folder is its own page; folders do not share code.

- `HELLO-WORLD/` — first test page (HTML + CSS).
- `profile/` — self-introduction card page; `main.js` exposes `initApp()`, which runs on `DOMContentLoaded`. Theme color: `#667eea`.

## Running
No build, package manager, lint, or test setup. Open a folder's `index.html` in a browser.

## Conventions
- Each page links its own `style.css` (and `main.js` if it has one) by relative path.
- UI text is mostly Korean (`profile/` uses `lang="ko"`).
- `test.txt` files in each folder are empty placeholders.
