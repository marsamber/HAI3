/**
 * Menu Component
 *
 * Side navigation menu displaying screenset menu items.
 * Uses @hai3/uikit Sidebar components for proper styling and collapsible behavior.
 * Supports two-level nested menu items with expand/collapse functionality.
 */

import React from 'react';
import { useAppSelector, useAppDispatch, useNavigation, useTranslation, uikitRegistry, UiKitIcon, type MenuState, type MenuItem } from '@hai3/react';
import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuIcon,
  SidebarHeader,
} from '@hai3/uikit';
import { menuActions } from '@hai3/framework';
import { ChevronDown, ChevronRight } from 'lucide-react';

export interface MenuProps {
  children?: React.ReactNode;
}

export const Menu: React.FC<MenuProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const menuState = useAppSelector((state) => state['layout/menu'] as MenuState | undefined);
  const { currentScreen, navigateToScreen, currentScreenset } = useNavigation();
  const { t } = useTranslation();

  const collapsed = menuState?.collapsed ?? false;
  const items: MenuItem[] = menuState?.items ?? [];
  const expandedItems: string[] = menuState?.expandedItems ?? [];

  // Get app logo icons from registry
  const AppLogo = uikitRegistry.getIcon(UiKitIcon.AppLogo);
  const AppLogoText = uikitRegistry.getIcon(UiKitIcon.AppLogoText);

  const handleToggleCollapse = () => {
    dispatch(menuActions.toggleMenu());
  };

  const handleToggleMenuItem = (itemId: string) => {
    dispatch(menuActions.toggleMenuItem(itemId));
  };

  // Check if any child is active
  const isChildActive = (item: MenuItem): boolean => {
    if (!item.children) return false;
    return item.children.some(child => child.id === currentScreen);
  };

  // Render a single menu item (can be parent or child)
  const renderMenuItem = (item: MenuItem, isChild = false) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.id);
    const isActive = item.id === currentScreen;
    const isParentActive = isChildActive(item);
    const icon = item.icon ? uikitRegistry.getIcon(item.icon) : null;

    return (
      <React.Fragment key={item.id}>
        <SidebarMenuItem>
          <SidebarMenuButton
            isActive={isActive || (isParentActive && !isChild)}
            onClick={() => {
              if (hasChildren) {
                handleToggleMenuItem(item.id);
              } else {
                navigateToScreen(currentScreenset ?? '', item.id);
              }
            }}
            tooltip={collapsed ? t(item.label) : undefined}
            className={isChild ? 'pl-8' : ''}
          >
            {icon && (
              <SidebarMenuIcon>
                {icon}
              </SidebarMenuIcon>
            )}
            <span>{t(item.label)}</span>
            {hasChildren && !collapsed && (
              <span className="ml-auto">
                {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </span>
            )}
          </SidebarMenuButton>
        </SidebarMenuItem>

        {/* Render children if expanded */}
        {hasChildren && isExpanded && !collapsed && (
          <>
            {item.children!.map(child => renderMenuItem(child, true))}
          </>
        )}
      </React.Fragment>
    );
  };

  return (
    <Sidebar collapsed={collapsed}>
      {/* Logo/Brand area with collapse button */}
      <SidebarHeader
        logo={AppLogo}
        logoText={!collapsed ? AppLogoText : undefined}
        collapsed={collapsed}
        onClick={handleToggleCollapse}
      />

      {/* Menu items */}
      <SidebarContent>
        <SidebarMenu>
          {items.map((item: MenuItem) => renderMenuItem(item))}
        </SidebarMenu>
      </SidebarContent>

      {children}
    </Sidebar>
  );
};

Menu.displayName = 'Menu';
