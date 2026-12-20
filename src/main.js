import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes } from './router'
import './css/main.css'

export const createApp = ViteSSG(
  App,
  {
    routes,
    base: import.meta.env.BASE_URL,
    includedRoutes: ['/', '/projects', '/writing', '/speaking', '/contact'],
  },
  ({ router }) => {
    router.beforeEach((to, from, next) => {
      if (typeof window !== 'undefined') window.scrollTo(0, 0)
      next()
    })
  },
)
