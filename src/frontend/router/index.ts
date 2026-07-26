import { createRouter, createWebHashHistory } from 'vue-router';
import { childRoutes } from '@/backend/app/navigation';
import AboutView from '@/frontend/views/AboutView.vue';
import ContactView from '@/frontend/views/ContactView.vue';
import HomeView from '@/frontend/views/HomeView.vue';
import PortfolioView from '@/frontend/views/PortfolioView.vue';
import ResumeSection from '@/frontend/views/ResumeSection.vue';
import TfgView from '@/frontend/views/TfgView.vue';

const routeComponents = {
  about: AboutView,
  resume: ResumeSection,
  portfolio: PortfolioView,
  contact: ContactView,
  tfg: TfgView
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
