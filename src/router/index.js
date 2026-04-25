import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import DepartmentsView from '../views/DepartmentsView.vue'
import DoctorsView from '../views/DoctorsView.vue'
import SchedulesView from '../views/SchedulesView.vue'
import { useClinicStore } from '../stores/useClinicStore'

const routes = [
  { path: '/', redirect: '/departments' },
  { path: '/login', name: 'login', component: LoginView, meta: { guestOnly: true } },
  {
    path: '/departments',
    name: 'departments',
    component: DepartmentsView,
    meta: { requiresAuth: true },
  },
  { path: '/doctors', name: 'doctors', component: DoctorsView, meta: { requiresAuth: true } },
  {
    path: '/schedules',
    name: 'schedules',
    component: SchedulesView,
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  const store = useClinicStore()
  const isLoggedIn = store.isLoggedIn.value

  if (to.meta.requiresAuth && !isLoggedIn) {
    return '/login'
  }

  if (to.meta.guestOnly && isLoggedIn) {
    return '/departments'
  }

  return true
})

export default router
