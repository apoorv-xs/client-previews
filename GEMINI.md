# `B:\client-previews` Guidelines
- **Purpose:** High-conviction interactive 3D/WebGPU client preview pitches (TVM Week 1 targets & outbound demos). Keep ERAVEX core IP private.
- **Build & Lint:** `npm run build` / `npx tsc -b` / `npx oxlint` (0 errors).
- **UI & 3D Gate:** Sentence-case headings, real client domain copy, semantic CSS variables, `>= 60 FPS`, `dpr_max: 2`, `gltf_max_mb: 5`, explicit `dispose()`.
- **Verification:** Run Playwright (`npx playwright test`) or Chrome DevTools across desktop + mobile viewports with `0` console errors before sending any preview link.
