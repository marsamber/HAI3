# screensets Specification Delta

## ADDED Requirements

### Requirement: Two-level menu hierarchy support

The menu system SHALL support two-level hierarchy with parent items containing sub-items (children).

#### Scenario: Parent item with children in menu config

```typescript
// src/screensets/demo/demoScreenset.tsx
export const demoScreenset: ScreensetConfig = {
  id: 'demo',
  name: 'Demo',
  defaultScreen: 'helloworld',
  menu: [
    {
      menuItem: { 
        id: 'helloworld', 
        label: 'screen.demo.helloworld:title', 
        icon: 'demo:home' 
      },
      screen: () => import('./screens/helloworld/HelloWorldScreen'),
    },
    {
      menuItem: {
        id: 'components',
        label: 'Components',
        icon: 'demo:components',
        children: [
          { 
            id: 'actions', 
            label: 'Actions', 
            screenId: 'actions' 
          },
          { 
            id: 'forms', 
            label: 'Forms', 
            screenId: 'forms' 
          },
        ],
      },
      // Parent items can have screen or be navigation-only
    },
  ],
};
```

**GIVEN** a screenset with nested menu configuration
**WHEN** the menu is rendered
**THEN** the system SHALL:
- Display parent items with expand/collapse indicator
- Display sub-items indented under parent when expanded
- Support parent items with or without associated screens

#### Scenario: Flat menu backwards compatibility

```typescript
// Existing flat menu structure continues to work
export const simpleScreenset: ScreensetConfig = {
  id: 'simple',
  menu: [
    { menuItem: { id: 'home', label: 'Home', screenId: 'home' }, screen: () => import('./Home') },
    { menuItem: { id: 'about', label: 'About', screenId: 'about' }, screen: () => import('./About') },
  ],
};
```

**GIVEN** a screenset with flat menu structure (no children)
**WHEN** the menu is rendered
**THEN** the system SHALL:
- Render items as before (no expand/collapse indicators)
- Maintain existing behavior and styling
- Require no code changes to existing screensets

### Requirement: Menu expand/collapse state management

The menu state SHALL track which parent items are expanded or collapsed.

#### Scenario: Toggle parent item expansion

```typescript
// User clicks parent item toggle button
dispatch(menuActions.toggleMenuItem('components'));
```

**GIVEN** a parent menu item
**WHEN** user clicks the expand/collapse toggle
**THEN** the system SHALL:
- Toggle the item's expanded state in Redux
- Animate the sub-items appearing/disappearing
- Persist expanded state during session

#### Scenario: Auto-expand parent on sub-item navigation

```typescript
// User navigates directly to /demo/forms via URL
navigateToScreen('demo', 'forms');
```

**GIVEN** a URL navigation to a sub-item screen
**WHEN** the navigation occurs
**THEN** the system SHALL:
- Automatically expand the parent item ('components')
- Highlight the sub-item ('forms')
- Scroll the menu to make the sub-item visible

### Requirement: Parent item highlighting

Parent items SHALL be highlighted when any of their children is active.

#### Scenario: Sub-item active highlights parent

```typescript
// Current screen: 'forms' (child of 'components')
const isParentActive = item.children?.some(child => child.id === currentScreen);
```

**GIVEN** a user is on a sub-item screen
**WHEN** the menu is rendered
**THEN** the system SHALL:
- Highlight the active sub-item
- Apply secondary highlight style to the parent item
- Keep the parent expanded

### Requirement: Collapsed sidebar nested menu handling

The menu SHALL handle nested items gracefully when sidebar is collapsed.

#### Scenario: Collapsed sidebar shows flyout on hover

```typescript
// Sidebar is collapsed, user hovers over parent item with children
```

**GIVEN** a collapsed sidebar with nested menu items
**WHEN** user hovers over a parent item
**THEN** the system SHALL:
- Show a flyout menu with sub-items
- Position flyout adjacent to sidebar
- Close flyout when mouse leaves

#### Scenario: Collapsed sidebar tooltip for leaf items

```typescript
// Sidebar is collapsed, user hovers over item without children
```

**GIVEN** a collapsed sidebar with leaf menu items
**WHEN** user hovers over a leaf item
**THEN** the system SHALL:
- Show tooltip with item label
- Maintain existing tooltip behavior

### Requirement: Keyboard navigation for nested menus

The menu SHALL support keyboard navigation for nested items.

#### Scenario: Arrow key navigation

```typescript
// User presses arrow keys to navigate menu
```

**GIVEN** a menu with nested items
**WHEN** user presses arrow keys
**THEN** the system SHALL:
- Arrow Down: Move to next item (including sub-items if expanded)
- Arrow Up: Move to previous item
- Arrow Right: Expand parent item if collapsed
- Arrow Left: Collapse parent item if expanded
- Enter: Navigate to selected item's screen

#### Scenario: Focus management

```typescript
// Menu receives focus via Tab key
```

**GIVEN** a menu with focus
**WHEN** user navigates with keyboard
**THEN** the system SHALL:
- Maintain visible focus indicator
- Skip disabled items
- Wrap focus at menu boundaries
