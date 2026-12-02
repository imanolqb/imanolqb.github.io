import { createRouter, createWebHistory } from 'vue-router';
import type { Component } from 'vue';
import { childRoutes, type NavigationRouteName } from '@/content/app/navigation';
import HomeView from '@/app/HomeView.vue';
import AboutView from '@/features/about/AboutView.vue';
import ContactView from '@/features/contact/ContactView.vue';
import PortfolioView from '@/features/portfolio/PortfolioView.vue';
import PlanningPokerView from '@/features/planning-poker/PlanningPokerView.vue';
import ResumeView from '@/features/resume/ResumeView.vue';

const routeComponents: Record<NavigationRouteName, Component> = {
  about: AboutView,
  resume: ResumeView,
  portfolio: PortfolioView,
  contact: ContactView
};

// Compatibilidad con enlaces antiguos tipo /#/about: los convertimos en /about
// antes de que arranque el router, sin añadir una entrada nueva al historial.
if (window.location.hash.startsWith('#/')) {
  const legacyPath = window.location.hash.slice(1);
  window.history.replaceState(null, '', `${import.meta.env.BASE_URL.replace(/\/$/, '')}${legacyPath}`);
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/planning-poker',
      name: 'planning-poker',
      component: PlanningPokerView
    },
    {
      path: '/planning-poker/:roomCode',
      name: 'planning-poker-room',
      component: PlanningPokerView
    },
    {
      path: '/',
      name: 'home',
      component: HomeView,
      redirect: '/about',
      children: childRoutes.map((route) => ({
        ...route,
        components: {
          content: routeComponents[route.name]
        }
      }))
    }
  ]
});

export default router;
