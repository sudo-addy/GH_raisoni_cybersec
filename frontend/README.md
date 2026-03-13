# API Security Scanner (Frontend)

This frontend is a **React + TypeScript + Tailwind** dashboard designed to visualize API scanning results, offer remediation guidance, and provide a clean developer experience.

## Figma & UX
A core focus is to implement a modern UX based on a Figma design. Link your Figma prototype here and wireframe the primary flows:

- Dashboard (risk heatmap, summary widgets)
- Scan configuration (API base URL, OpenAPI spec, auth)
- Report view (findings list + evidence)
- Fix suggestions (auto-generated remediation snippets)

> 🧩 **Example Figma placeholder:** `https://www.figma.com/file/XXXXX/api-security-scanner` (replace with your actual design link)

## Getting started

```bash
cd frontend
npm install
npm run dev
```

## How to use this code for an AI agent

1. The `src/pages` folder contains the core UX modules.
2. The `App.tsx` router defines navigation between pages.
3. Replace placeholder data with real API calls using `axios` or `react-query`.
4. Add additional UI components under `src/components/` as needed.

---

This repo is built to be extended by an AI assistant: it has clean entry points for wiring up scan results and visualizing vulnerabilities.
