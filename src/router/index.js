// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'



//import HomeView from '../views/HomeView.vue'
//import AboutView from '../views/AboutView.vue'

//import PublicLayout from '../layouts/public/PublicLayout.vue'

const router = createRouter({
  //history: createWebHistory(), //DEFAULT
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
        path: '/',
        // name: 'PublicLayout',
        component: () => import('../layouts/public/PublicLayout.vue'),
    },

    {
        path: '/about',
        name: 'about',
        component: () => import('../views/AboutView.vue'), //lazzy way
    },
    {
      path: '/blog',
      name: 'blog',
    component: () => import('../views/Blog.vue'),
    }, 
    {
      path: '/blog/:post', 
      name: 'Post',
      component: () => import('../views/Post.vue'),
    },
    {
      path: '/user/:user/post/:post',
      name: 'UserPost',
      component: () => import('../views/UserPost.vue'),
    },
    {
      path: '/compras/:orderId(\\d+)', //solo numeros como parametro 
      name: 'Order',
      component: () => import('../views/Order.vue'),
    },
    {
      path: '/compras/:productName', //solo letras como paraemetro
      name: 'Product',
      component: () => import('../views/Product.vue'),
    },
    {
      path: '/users/:userId(\\d+)?', //el id es opcional ?
      name: 'Users',
      component: () => import('../views/Users.vue'),
      children: [
        {
          // users/:userId/profile
          path: 'profile',
          component: () => import('../views/users/Profile.vue'),
        },
        {
          // users/:userId/courses
          path: 'courses',
          component: () => import('../views/users/Courses.vue'),
        }
      ]
    },
    //Ruta de not found
    {
      path: '/:pathMatch(.*)',
      name: 'NotFound',
      component: () => import('../views/NotFound.vue'),
    }

  ]
})

export default router