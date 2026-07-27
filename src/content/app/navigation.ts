export type AppRouteName = 'about' | 'resume' | 'portfolio' | 'contact' | 'tfg';
export type NavigationRouteName = Exclude<AppRouteName, 'tfg'>;

export interface NavigationItem {
  id: NavigationRouteName;
  route: NavigationRouteName;
}

export interface ChildRouteDefinition {
  path: `/${NavigationRouteName}`;
  name: NavigationRouteName;
}

export const navigationItems: NavigationItem[] = [
  { id: 'about', route: 'about' },
  { id: 'resume', route: 'resume' },
  { id: 'portfolio', route: 'portfolio' },
  { id: 'contact', route: 'contact' }
];

export const childRoutes: ChildRouteDefinition[] = navigationItems.map((item) => ({
  path: `/${item.route}`,
  name: item.route
}));
