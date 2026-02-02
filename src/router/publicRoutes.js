// src/router/publicRoutes.js

export default [
  {
    path: '', // esto renderiza en '/'
    name: 'home',
    component: () => import('../views/HomeView.vue'),
  },
  {
    path: 'about',
    name: 'about-public',
    component: () => import('../views/AboutView.vue'),
  },
  {
    path: 'contact',
    name: 'contact',
    component: () => import('../views/ContactView.vue'),
  }
]

