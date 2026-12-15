import { createRouter, createWebHashHistory } from 'vue-router'
import Dashboard from '../components/Dashboard.vue';

export const links = [
  { path: '/ejemplo1', name: 'Ejemplo 1', component: () => import('../components/ejemplouno.vue') },
  { path: '/plantilla base', name: 'Plantilla Base', component: () => import('../components/plantilla base.vue') },
  { path: '/ejemplo2', name: 'Ejemplo 2', component: () => import('../components/ejemplodos.vue') },
  { path: '/ejemplo3', name: 'Ejemplo 3', component: () => import('../components/ejemplotres.vue') },
  { path: '/ejemplo4', name: 'Ejemplo 4', component: () => import('../components/ejemplocuatro.vue') },
  { path: '/ejemplo5', name: 'Ejemplo 5', component: () => import('../components/ejemplocinco.vue') },
  { path: '/ejemplo6', name: 'Ejemplo 6', component: () => import('../components/ejemploseis.vue') },
  { path: '/ejemplo7', name: 'Ejemplo 7', component: () => import('../components/ejemplosiete.vue') },


];

export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Dashboard,
      children: links.map(route => ({
        path: `${route.path.slice(1)}`,
        name: route.name,
        component: route.component
      }))
    }
  ]
}); 
