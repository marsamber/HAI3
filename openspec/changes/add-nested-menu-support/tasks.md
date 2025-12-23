# Implementation Tasks

## 1. State Management
- [ ] 1.1 Add `expandedItems: string[]` to MenuState interface in `packages/framework/src/layoutTypes.ts`
- [ ] 1.2 Add `toggleMenuItem` action to `menuSlice.ts` for expand/collapse
- [ ] 1.3 Add `setExpandedItems` action to `menuSlice.ts` for bulk updates

## 2. Navigation Plugin Updates
- [ ] 2.1 Update `buildMenuItems()` in `packages/framework/src/plugins/navigation.ts` to preserve children
- [ ] 2.2 Add logic to auto-expand parent when navigating to sub-item

## 3. Menu Component Updates
- [ ] 3.1 Update Menu.tsx to render nested items recursively
- [ ] 3.2 Add expand/collapse toggle button for parent items
- [ ] 3.3 Add indentation styling for sub-items
- [ ] 3.4 Implement parent highlight when sub-item is active
- [ ] 3.5 Handle collapsed sidebar state (show flyout or tooltip)
- [ ] 3.6 Add keyboard navigation support (arrow keys)

## 4. UIKit Components (if needed)
- [ ] 4.1 Check if @hai3/uikit Sidebar components support nested items
- [ ] 4.2 Extend SidebarMenuItem to support expandable state if needed

## 5. Demo Screenset Integration
- [ ] 5.1 Update demo screenset menu with nested structure example
- [ ] 5.2 Group existing screens logically (e.g., "Components → Actions, Forms, Data")

## 6. Testing & Validation
- [ ] 6.1 Test expand/collapse functionality
- [ ] 6.2 Test URL navigation to sub-items
- [ ] 6.3 Test collapsed sidebar with nested items
- [ ] 6.4 Test backwards compatibility with flat menus
- [ ] 6.5 Test keyboard navigation
- [ ] 6.6 Run `npm run arch:check`
- [ ] 6.7 Test in Chrome via dev server
