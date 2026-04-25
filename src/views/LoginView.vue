<script>
import { useClinicStore } from '../stores/useClinicStore'

export default {
  name: 'LoginView',
  data() {
    return {
      store: null,
      username: 'Admin',
      password: 'password123',
      errorMessage: '',
    }
  },
  created() {
    this.store = useClinicStore()
  },
  methods: {
    onSubmit() {
      const result = this.store.login(this.username, this.password)
      if (!result.ok) {
        this.errorMessage = result.message
        return
      }

      this.errorMessage = ''
      this.$router.push('/departments')
    },
  },
}
</script>

<template>
  <div class="row justify-content-center">
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card shadow-sm border-0">
        <div class="card-body p-4">
          <h1 class="h4 mb-1">Login</h1>
          <p class="text-body-secondary mb-4">Use any username/password to enter dummy mode.</p>

          <div v-if="errorMessage" class="alert alert-danger py-2">{{ errorMessage }}</div>

          <form @submit.prevent="onSubmit">
            <div class="mb-3">
              <label for="username" class="form-label">Username</label>
              <input id="username" v-model="username" class="form-control" />
            </div>
            <div class="mb-3">
              <label for="password" class="form-label">Password</label>
              <input id="password" v-model="password" type="password" class="form-control" />
            </div>
            <button class="btn btn-primary w-100">Sign in</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>
