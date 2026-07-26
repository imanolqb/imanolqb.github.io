export type AppRouteName = 'about' | 'resume' | 'portfolio' | 'contact' | 'tfg';

export interface NavigationItem {
  id: AppRouteName;
  route: AppRouteName;
}

export interface ChildRouteDefinition {
  path: `/${AppRouteName}`;
  name: AppRouteName;
}

export const navigationItems: NavigationItem[] = [
  { id: 'about', route: 'about' },
  { id: 'resume', route: 'resume' },
  { id: 'portfolio', route: 'portfolio' },
  { id: 'contact', route: 'contact' },
  { id: 'tfg', route: 'tfg' }
];

export const childRoutes: ChildRouteDefinition[] = navigationItems.map((item) => ({
  path: `/${item.route}`,
  name: item.route
}));
