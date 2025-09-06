import { createRouter, createWebHistory } from 'vue-router'

import CompletedView from '../view/CompletedView.vue'
import OnGoingView from '../view/OnGoingView.vue'
import TaskView from '../view/TaskView.vue'
const routes = [
  { path: '/ongoing', component: OnGoingView },
  { path: '/completed', component: CompletedView },
  { path: '/task', component: TaskView },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
