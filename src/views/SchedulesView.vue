<script>
import { useClinicStore } from '../stores/useClinicStore'

export default {
  name: 'SchedulesView',
  data() {
    return {
      editingId: null,
      message: '',
      messageType: 'success',
      form: {
        doctorID: '',
        departmentID: '',
        date: '',
        startTime: '',
        endTime: '',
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
    departmentsList() {
      return this.store.departments?.value ?? this.store.departments ?? []
    },
    schedulesList() {
      return this.store.schedules?.value ?? this.store.schedules ?? []
    },
    rows() {
      return this.schedulesList.map((item) => ({
        ...item,
        doctorName: this.doctorsList.find((doctor) => doctor.doctorID === item.doctorID)?.name || '-',
        departmentName: this.departmentsList.find((department) => department.departmentID === item.departmentID)?.name || '-',
      }))
    },
  },
  methods: {
    resetForm() {
      this.editingId = null
      this.form.doctorID = ''
      this.form.departmentID = ''
      this.form.date = ''
      this.form.startTime = ''
      this.form.endTime = ''
    },
    save() {
      if (!this.form.doctorID || !this.form.departmentID || !this.form.date || !this.form.startTime || !this.form.endTime) {
        this.messageType = 'danger'
        this.message = 'All schedule fields are required.'
        return
      }

      const payload = {
        doctorID: this.form.doctorID,
        departmentID: this.form.departmentID,
        date: this.form.date,
        startTime: this.form.startTime,
        endTime: this.form.endTime,
      }

      const result = this.editingId
        ? this.store.updateSchedule(this.editingId, payload)
        : this.store.addSchedule(payload)

      this.messageType = result.ok ? 'success' : 'danger'
      this.message = result.ok ? (this.editingId ? 'Schedule modified' : 'Schedule created') : result.message

      if (result.ok) this.resetForm()
    },
    edit(item) {
      this.editingId = item.id
      this.form.doctorID = item.doctorID
      this.form.departmentID = item.departmentID
      this.form.date = item.date
      this.form.startTime = item.startTime
      this.form.endTime = item.endTime
    },
    remove(id) {
      const result = this.store.removeSchedule(id)
      this.messageType = result.ok ? 'success' : 'danger'
      this.message = result.ok ? 'Schedule deleted' : result.message
    },
  },
}
</script>

<template>
  <div class="row g-4">
    <div class="col-12 col-lg-4">
      <div class="card border-0 shadow-sm">
        <div class="card-body">
          <h2 class="h5">{{ editingId ? 'Edit Schedule' : 'Create Schedule' }}</h2>
          <form class="mt-3" @submit.prevent="save">
            <div class="mb-3">
              <label class="form-label">Doctor</label>
              <select v-model="form.doctorID" class="form-select">
                <option disabled value="">Select doctor</option>
                <option v-for="doctor in doctorsList" :key="doctor.id" :value="doctor.doctorID">
                  {{ doctor.doctorID }} - {{ doctor.name }}
                </option>
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label">Department</label>
              <select v-model="form.departmentID" class="form-select">
                <option disabled value="">Select department</option>
                <option
                  v-for="department in departmentsList"
                  :key="department.id"
                  :value="department.departmentID"
                >
                  {{ department.departmentID }} - {{ department.name }}
                </option>
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label">Date</label>
              <input v-model="form.date" type="date" class="form-control" />
            </div>
            <div class="row g-2">
              <div class="col-6 mb-3">
                <label class="form-label">Start Time</label>
                <input v-model="form.startTime" type="time" class="form-control" />
              </div>
              <div class="col-6 mb-3">
                <label class="form-label">End Time</label>
                <input v-model="form.endTime" type="time" class="form-control" />
              </div>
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
          <h2 class="h5 mb-3">Schedule List (Dummy Data)</h2>
          <div v-if="message" :class="`alert alert-${messageType} py-2`">{{ message }}</div>
          <div class="table-responsive">
            <table class="table table-sm align-middle">
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Department</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th class="text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in rows" :key="item.id">
                  <td>{{ item.doctorName }}</td>
                  <td>{{ item.departmentName }}</td>
                  <td>{{ item.date }}</td>
                  <td>{{ item.startTime }} - {{ item.endTime }}</td>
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
