import { createRouter, createWebHashHistory } from 'vue-router';
import type { Component } from 'vue';
import { childRoutes, type NavigationRouteName } from '@/content/app/navigation';
import HomeView from '@/app/HomeView.vue';
import AboutView from '@/features/about/AboutView.vue';
import ContactView from '@/features/contact/ContactView.vue';
import PortfolioView from '@/features/portfolio/PortfolioView.vue';
import ResumeView from '@/features/resume/ResumeView.vue';

const routeComponents: Record<NavigationRouteName, Component> = {
  about: AboutView,
  resume: ResumeView,
  portfolio: PortfolioView,
  contact: ContactView
};

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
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
