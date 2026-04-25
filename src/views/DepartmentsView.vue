<script>
import { useClinicStore } from '../stores/useClinicStore'

export default {
  name: 'DepartmentsView',
  data() {
    return {
      editingId: null,
      message: '',
      messageType: 'success',
      form: {
        departmentID: '',
        name: '',
        description: '',
      },
    }
  },
  computed: {
    store() {
      return useClinicStore()
    },
    departmentsList() {
      return this.store.departments?.value ?? this.store.departments ?? []
    },
  },
  methods: {
    resetForm() {
      this.editingId = null
      this.form.departmentID = ''
      this.form.name = ''
      this.form.description = ''
    },
    save() {
      if (!this.form.departmentID.trim() || !this.form.name.trim()) {
        this.messageType = 'danger'
        this.message = 'Department ID and Name are required.'
        return
      }

      const payload = {
        departmentID: this.form.departmentID.trim(),
        name: this.form.name.trim(),
        description: this.form.description.trim(),
      }

      if (this.editingId) {
        this.store.updateDepartment(this.editingId, payload)
        this.message = 'Department modified'
      } else {
        this.store.addDepartment(payload)
        this.message = 'Department created'
      }

      this.messageType = 'success'
      this.resetForm()
    },
    edit(item) {
      this.editingId = item.id
      this.form.departmentID = item.departmentID
      this.form.name = item.name
      this.form.description = item.description || ''
    },
    remove(id) {
      const result = this.store.removeDepartment(id)
      this.messageType = result.ok ? 'success' : 'danger'
      this.message = result.ok ? 'Department deleted' : result.message
    },
  },
}
</script>

<template>
  <div class="row g-4">
    <div class="col-12 col-lg-4">
      <div class="card border-0 shadow-sm">
        <div class="card-body">
          <h2 class="h5">{{ editingId ? 'Edit Department' : 'Create Department' }}</h2>
          <form class="mt-3" @submit.prevent="save">
            <div class="mb-3">
              <label class="form-label">Department ID</label>
              <input v-model="form.departmentID" class="form-control" maxlength="10" />
            </div>
            <div class="mb-3">
              <label class="form-label">Name</label>
              <input v-model="form.name" class="form-control" />
            </div>
            <div class="mb-3">
              <label class="form-label">Description</label>
              <textarea v-model="form.description" class="form-control" rows="3"></textarea>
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
          <h2 class="h5 mb-3">Department List (Dummy Data)</h2>
          <div v-if="message" :class="`alert alert-${messageType} py-2`">{{ message }}</div>
          <div class="table-responsive">
            <table class="table table-sm align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th class="text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in departmentsList" :key="item.id">
                  <td>{{ item.departmentID }}</td>
                  <td>{{ item.name }}</td>
                  <td>{{ item.description || '-' }}</td>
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
