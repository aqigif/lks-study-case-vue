import { computed, ref } from 'vue'

const today = new Date().toISOString().slice(0, 10)

const defaultDepartments = [
  { id: 1, departmentID: 'KD01', name: 'General Clinic', description: 'Basic outpatient services' },
  { id: 2, departmentID: 'KD02', name: 'Dental', description: 'Dental treatment and consultation' },
]

const defaultDoctors = [
  {
    id: 1,
    doctorID: 'DOC001',
    name: 'Dr. Amelia',
    gender: 'F',
    phone: '081234567890',
    address: 'Jl. Sudirman No. 10',
    email: 'amelia@clinic.local',
    bio: 'Internal medicine specialist',
  },
  {
    id: 2,
    doctorID: 'DOC002',
    name: 'Dr. Budi',
    gender: 'M',
    phone: '081234567891',
    address: 'Jl. Thamrin No. 20',
    email: 'budi@clinic.local',
    bio: 'Family doctor',
  },
]

const defaultSchedules = [
  {
    id: 1,
    doctorID: 'DOC001',
    departmentID: 'KD01',
    date: '2026-04-30',
    startTime: '09:00',
    endTime: '12:00',
  },
  {
    id: 2,
    doctorID: 'DOC002',
    departmentID: 'KD02',
    date: '2026-05-01',
    startTime: '13:00',
    endTime: '16:00',
  },
]

const token = ref(localStorage.getItem('token') || '')
const user = ref(token.value ? { id: 1, full_name: 'John Doe', username: 'Admin' } : null)
const departments = ref([...defaultDepartments])
const doctors = ref([...defaultDoctors])
const schedules = ref([...defaultSchedules])

const isLoggedIn = computed(() => Boolean(token.value))

const nextNumericId = (items) => {
  if (!items.length) return 1
  return Math.max(...items.map((item) => item.id)) + 1
}

const toMinutes = (value) => {
  const [hour, minute] = value.split(':').map(Number)
  return (hour * 60) + minute
}

const hasScheduleConflict = (payload, exceptId = null) => {
  const start = toMinutes(payload.startTime)
  const end = toMinutes(payload.endTime)

  return schedules.value.some((item) => {
    if (exceptId && item.id === exceptId) return false
    if (item.doctorID !== payload.doctorID || item.date !== payload.date) return false
    const itemStart = toMinutes(item.startTime)
    const itemEnd = toMinutes(item.endTime)
    return start < itemEnd && end > itemStart
  })
}

const login = (username, password) => {
  if (!username || !password) {
    return { ok: false, message: 'Wrong username or password' }
  }

  token.value = 'dummy-token-123'
  localStorage.setItem('token', token.value)
  user.value = { id: 1, full_name: 'John Doe', username: 'Admin' }

  return { ok: true, message: 'Login success' }
}

const logout = () => {
  token.value = ''
  user.value = null
  localStorage.removeItem('token')
}

const addDepartment = (payload) => {
  departments.value.push({ id: nextNumericId(departments.value), ...payload })
}

const updateDepartment = (id, payload) => {
  const index = departments.value.findIndex((item) => item.id === id)
  if (index >= 0) departments.value[index] = { ...departments.value[index], ...payload }
}

const removeDepartment = (id) => {
  const target = departments.value.find((item) => item.id === id)
  if (!target) return { ok: false, message: 'Department not found' }

  const used = schedules.value.some((item) => item.departmentID === target.departmentID)
  if (used) return { ok: false, message: 'Department cannot deleted' }

  departments.value = departments.value.filter((item) => item.id !== id)
  return { ok: true }
}

const addDoctor = (payload) => {
  doctors.value.push({ id: nextNumericId(doctors.value), ...payload })
}

const updateDoctor = (id, payload) => {
  const index = doctors.value.findIndex((item) => item.id === id)
  if (index >= 0) doctors.value[index] = { ...doctors.value[index], ...payload }
}

const removeDoctor = (id) => {
  const target = doctors.value.find((item) => item.id === id)
  if (!target) return { ok: false, message: 'Doctor not found' }

  const used = schedules.value.some((item) => item.doctorID === target.doctorID)
  if (used) return { ok: false, message: 'Doctor cannot deleted' }

  doctors.value = doctors.value.filter((item) => item.id !== id)
  return { ok: true }
}

const addSchedule = (payload) => {
  if (payload.date < today) {
    return { ok: false, message: 'Date must be today or later' }
  }

  if (toMinutes(payload.startTime) >= toMinutes(payload.endTime)) {
    return { ok: false, message: 'Start Time must be before End Time' }
  }

  if (hasScheduleConflict(payload)) {
    return { ok: false, message: 'Schedule conflict for selected doctor' }
  }

  schedules.value.push({ id: nextNumericId(schedules.value), ...payload })
  return { ok: true }
}

const updateSchedule = (id, payload) => {
  const existing = schedules.value.find((item) => item.id === id)
  if (!existing) return { ok: false, message: 'Schedule not found' }

  if (existing.date < today) {
    return { ok: false, message: 'Past schedule cannot be modified' }
  }

  if (payload.date < today) {
    return { ok: false, message: 'Date must be today or later' }
  }

  if (toMinutes(payload.startTime) >= toMinutes(payload.endTime)) {
    return { ok: false, message: 'Start Time must be before End Time' }
  }

  if (hasScheduleConflict(payload, id)) {
    return { ok: false, message: 'Schedule conflict for selected doctor' }
  }

  const index = schedules.value.findIndex((item) => item.id === id)
  schedules.value[index] = { ...existing, ...payload }
  return { ok: true }
}

const removeSchedule = (id) => {
  const existing = schedules.value.find((item) => item.id === id)
  if (!existing) return { ok: false, message: 'Schedule not found' }
  if (existing.date < today) {
    return { ok: false, message: 'Past schedule cannot be deleted' }
  }
  schedules.value = schedules.value.filter((item) => item.id !== id)
  return { ok: true }
}

let instance

export const useClinicStore = () => {
  if (!instance) {
    instance = {
      token,
      user,
      isLoggedIn,
      departments,
      doctors,
      schedules,
      login,
      logout,
      addDepartment,
      updateDepartment,
      removeDepartment,
      addDoctor,
      updateDoctor,
      removeDoctor,
      addSchedule,
      updateSchedule,
      removeSchedule,
    }
  }
  return instance
}
