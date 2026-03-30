# Feature Modules Architecture

This project uses a **feature-based architecture**. Instead of grouping files by type (e.g., all components together, all hooks together), files are grouped by the business feature they belong to.

## Structure of a Feature Module

Each feature (e.g., `auth`, `products`, `billing`) should have its own folder inside `src/features/` and can contain the following directories:

```
src/features/my-feature/
├── api/            # React Query hooks and API calls (fetch/axios) for this feature
├── components/     # UI Components strictly tied to this feature
├── hooks/          # Custom hooks specific to this feature
├── stores/         # Zustand or state management slices for this feature
├── types/          # TypeScript interfaces/types for this feature
└── index.ts        # The public API of the feature (export only what other modules need)
```

## Rules
1. **A feature can import from `src/shared/*` or `src/lib/*`**.
2. **A feature CANNOT import internal files from another feature directly**. It should only import from that feature's `index.ts` public API.
3. If a component is used across multiple features, it should be moved to `src/shared/components/`.

## Shared & Global Folders
- `src/shared/`: Shared, generic components (Buttons, Inputs), hooks, utils, and types.
- `src/lib/`: Third-party library configurations (e.g., `react-query.ts`, `axios.ts`).
- `src/api/`: Global API logic, interceptors, etc.
