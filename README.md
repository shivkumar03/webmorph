# WebMorph — Interfaces That Reconfigure Around User Intent

Built for **SNH'26 SpectoV National Hackathon — Track 2: Web Development (Challenge SNH-WD-02)**.

## Overview
WebMorph is an adaptive enterprise workspace whose information hierarchy, layout topology, sidebar navigation, contextual actions, component density, and execution workflow dynamically reconfigure around inferred user intent, device context, feedback history, and accessibility needs.

## Quick Start

```bash
npm install
npm run dev
```

- Frontend (Vite + React): `http://localhost:5173`
- Backend API (Express): `http://localhost:3001`

Production single-server mode (serves `dist/` + `/api/*`):

```bash
npm run build
npm start
```

## Key Capabilities
- **Dual-Path Intent Engine**: Works 100% offline with a deterministic rule-based NLP classifier (`src/engine/intentEngine.ts`), with optional Gemini/OpenAI API enhancement when configured.
- **Dynamic UI Morphing**: Real-time Framer Motion transitions across 6 layout topologies (`executive`, `investigation`, `analytical`, `cohort`, `telemetry`, `triage`, plus `mobile-focus`) and 12 interactive widgets.
- **Task-Specific Navigation & Workflows**: Interactive sidebar & view tabs morph per task and pair with auto-generated 4–6 step workflows with progress persistence.
- **Feedback Learning Loop**: 👍 Helpful, 👎 Not Helpful, Pin, Hide, and Move controls update per-intent learned priority weights (`localStorage` + `/api/preferences` with MongoDB or JSON fallback).
- **Context & Accessibility Adaptation**: Live/simulated Desktop, Tablet, and Mobile focus modes plus Large Text, High Contrast, Reduced Animation, Simplified Layout, Keyboard Navigation, and Compact/Comfortable density.
- **5 One-Click Demo Scenarios**: Built-in demo switcher for hackathon judges plus an **About WebMorph** presentation page.
