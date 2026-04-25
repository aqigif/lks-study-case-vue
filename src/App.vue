<script>
import { useClinicStore } from './stores/useClinicStore'

export default {
  name: 'App',
  computed: {
    store() {
      return useClinicStore()
    },
    isLoggedIn() {
      return this.store.isLoggedIn.value
    },
    currentUser() {
      return this.store.user.value
    },
  },
  methods: {
    onLogout() {
      this.store.logout()
      this.$router.push('/login')
    },
  },
}
</script>

<template>
  <div class="min-vh-100 bg-body-tertiary">
    <nav v-if="isLoggedIn" class="navbar navbar-expand-lg bg-primary navbar-dark shadow-sm">
      <div class="container">
        <span class="navbar-brand fw-semibold">Doctor Scheduler</span>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div id="mainNav" class="collapse navbar-collapse">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <RouterLink class="nav-link" to="/departments">Departments</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/doctors">Doctors</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/schedules">Schedules</RouterLink>
            </li>
          </ul>
          <div class="d-flex align-items-center gap-3 text-white-50">
            <span class="small">Signed in as {{ currentUser?.full_name }}</span>
            <button class="btn btn-sm btn-outline-light" @click="onLogout">Logout</button>
          </div>
        </div>
      </div>
    </nav>

    <main class="container py-4">
      <RouterView />
    </main>
  </div>
</template>
