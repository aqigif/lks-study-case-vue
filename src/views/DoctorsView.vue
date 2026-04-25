<script>
import { useClinicStore } from '../stores/useClinicStore'

export default {
  name: 'DoctorsView',
  data() {
    return {
      editingId: null,
      message: '',
      messageType: 'success',
      form: {
        doctorID: '',
        name: '',
        gender: 'M',
        phone: '',
        address: '',
        email: '',
        bio: '',
      },
    }
  },
  computed: {
    store() {
      return useClinicStore()
    },
    doctorsList() {
      return this.store.doctors?.value ?? this.store.doctors ?? []
    },
  },
  methods: {
    resetForm() {
      this.editingId = null
      this.form.doctorID = ''
      this.form.name = ''
      this.form.gender = 'M'
      this.form.phone = ''
      this.form.address = ''
      this.form.email = ''
      this.form.bio = ''
    },
    save() {
      if (!this.form.doctorID || !this.form.name || !this.form.phone || !this.form.address || !this.form.email) {
        this.messageType = 'danger'
        this.message = 'Doctor ID, Name, Phone, Address, and Email are required.'
        return
      }

      const payload = {
        doctorID: this.form.doctorID.trim(),
        name: this.form.name.trim(),
        gender: this.form.gender,
        phone: this.form.phone.trim(),
        address: this.form.address.trim(),
        email: this.form.email.trim(),
        bio: this.form.bio.trim(),
      }

      if (this.editingId) {
        this.store.updateDoctor(this.editingId, payload)
        this.message = 'Doctor modified'
      } else {
        this.store.addDoctor(payload)
        this.message = 'Doctor created'
      }

      this.messageType = 'success'
      this.resetForm()
    },
    edit(item) {
      this.editingId = item.id
      this.form.doctorID = item.doctorID
      this.form.name = item.name
      this.form.gender = item.gender
      this.form.phone = item.phone
      this.form.address = item.address
      this.form.email = item.email
      this.form.bio = item.bio || ''
    },
    remove(id) {
      const result = this.store.removeDoctor(id)
      this.messageType = result.ok ? 'success' : 'danger'
      this.message = result.ok ? 'Doctor deleted' : result.message
    },
  },
}
</script>

<template>
  <div class="row g-4">
    <div class="col-12 col-lg-4">
      <div class="card border-0 shadow-sm">
        <div class="card-body">
          <h2 class="h5">{{ editingId ? 'Edit Doctor' : 'Create Doctor' }}</h2>
          <form class="mt-3" @submit.prevent="save">
            <div class="mb-3">
              <label class="form-label">Doctor ID</label>
              <input v-model="form.doctorID" class="form-control" maxlength="15" />
            </div>
            <div class="mb-3">
              <label class="form-label">Name</label>
              <input v-model="form.name" class="form-control" />
            </div>
            <div class="mb-3">
              <label class="form-label">Gender</label>
              <select v-model="form.gender" class="form-select">
                <option value="M">Male</option>
                <option value="F">Female</option>
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label">Phone</label>
              <input v-model="form.phone" class="form-control" />
            </div>
            <div class="mb-3">
              <label class="form-label">Address</label>
              <textarea v-model="form.address" class="form-control" rows="2"></textarea>
            </div>
            <div class="mb-3">
              <label class="form-label">Email</label>
              <input v-model="form.email" type="email" class="form-control" />
            </div>
            <div class="mb-3">
              <label class="form-label">Bio</label>
              <textarea v-model="form.bio" class="form-control" rows="2"></textarea>
            </div>
            <div class="d-flex gap-2">
              <button class="btn btn-primary">{{ editingId ? 'Update' : 'Create' }}</button>
              <button type="button" class="btn btn-outline-secondary" @click="resetForm">Clear</button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <div class="col-12 col-lg-8">
      <div class="card border-0 shadow-sm">
        <div class="card-body">
          <h2 class="h5 mb-3">Doctor List (Dummy Data)</h2>
          <div v-if="message" :class="`alert alert-${messageType} py-2`">{{ message }}</div>
          <div class="table-responsive">
            <table class="table table-sm align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Gender</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th class="text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in doctorsList" :key="item.id">
                  <td>{{ item.doctorID }}</td>
                  <td>{{ item.name }}</td>
                  <td>{{ item.gender }}</td>
                  <td>{{ item.phone }}</td>
                  <td>{{ item.email }}</td>
                  <td class="text-end">
                    <div class="btn-group btn-group-sm">
                      <button class="btn btn-outline-primary" @click="edit(item)">Edit</button>
                      <button class="btn btn-outline-danger" @click="remove(item.id)">Delete</button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
