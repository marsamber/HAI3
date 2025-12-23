# Change: Add nested menu support (two-level hierarchy)

## Why

Many SaaS applications need grouped menu items for better organization. Currently, HAI3 menus are flat (single level), making it difficult to organize related screens logically. Users expect to see grouped navigation like "Settings → General, Security, Notifications" or "Users → List, Roles, Permissions".

## What Changes

- Extend menu state to track expanded/collapsed state for parent items
- Update Menu component to render nested items with expand/collapse functionality
- Add indentation styling for sub-items
- Handle collapsed sidebar state (show flyout or expand on hover)
- Update navigation logic to highlight parent when sub-item is active
- Auto-expand parent when navigating to sub-item via URL
- Update demo screenset with example nested menu
- Maintain backwards compatibility (flat menus continue to work)

## Impact

- **Affected specs**: `screensets` (menu configuration and rendering)
- **Affected code**:
  - `packages/framework/src/layoutTypes.ts` - MenuItem interface (already has children field)
  - `packages/framework/src/slices/menuSlice.ts` - Add expanded state tracking
  - `src/layout/Menu.tsx` - Render nested items with expand/collapse
  - `packages/framework/src/plugins/navigation.ts` - Update buildMenuItems to preserve children
  - `packages/screensets/src/types.ts` - MenuItemConfig (already has children field)
  - `src/screensets/demo/demoScreenset.tsx` - Add example nested menu
- **Breaking changes**: None (backwards compatible)
