import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import ExpenseDetails from '../views/ExpenseDetails.vue'
import NotFound from '../views/NotFound.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/expense/:id', name: 'ExpenseDetails', component: ExpenseDetails, props: true },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
